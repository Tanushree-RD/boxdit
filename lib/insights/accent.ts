import sharp from "sharp";
import type { AccentTheme } from "./types";

/**
 * The report's accent comes from the signature poster, with a genre-keyed
 * fallback so a failed image request never blocks a render. Colors are clamped
 * into a readable range against the dark contact-sheet background.
 */

const POSTER_ACCENT_TIMEOUT_MS = 4_000;
const MAX_POSTER_BYTES = 8_000_000;

const FALLBACK_BY_GENRE: Record<string, string> = {
  action: "#b96a46",
  adventure: "#a57a4b",
  animation: "#b18a52",
  comedy: "#c29a52",
  crime: "#9a745e",
  documentary: "#7f947c",
  drama: "#9a8867",
  family: "#a99560",
  fantasy: "#8a7a9a",
  history: "#a08460",
  horror: "#a95043",
  music: "#a8788a",
  mystery: "#75849a",
  romance: "#b87878",
  "science fiction": "#5f8fa0",
  "tv movie": "#8a8a8a",
  thriller: "#9b7259",
  war: "#8a7a63",
  western: "#a57a4b",
};

interface Rgb {
  r: number;
  g: number;
  b: number;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function parseHex(hex: string): Rgb | null {
  const match = hex.trim().match(/^#?([0-9a-f]{6})$/i);
  if (!match) return null;
  const value = Number.parseInt(match[1], 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
  };
}

function rgbToHex({ r, g, b }: Rgb): string {
  const toHex = (channel: number) =>
    Math.round(clamp(channel, 0, 255))
      .toString(16)
      .padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function rgbToHsl({ r, g, b }: Rgb): [number, number, number] {
  const red = r / 255;
  const green = g / 255;
  const blue = b / 255;
  const max = Math.max(red, green, blue);
  const min = Math.min(red, green, blue);
  const lightness = (max + min) / 2;

  if (max === min) return [0, 0, lightness];

  const delta = max - min;
  const saturation =
    lightness > 0.5 ? delta / (2 - max - min) : delta / (max + min);

  let hue: number;
  if (max === red) {
    hue = (green - blue) / delta + (green < blue ? 6 : 0);
  } else if (max === green) {
    hue = (blue - red) / delta + 2;
  } else {
    hue = (red - green) / delta + 4;
  }

  return [hue * 60, saturation, lightness];
}

function hslToRgb(hue: number, saturation: number, lightness: number): Rgb {
  const h = ((hue % 360) + 360) % 360;
  const c = (1 - Math.abs(2 * lightness - 1)) * saturation;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lightness - c / 2;

  let red = 0;
  let green = 0;
  let blue = 0;

  if (h < 60) [red, green, blue] = [c, x, 0];
  else if (h < 120) [red, green, blue] = [x, c, 0];
  else if (h < 180) [red, green, blue] = [0, c, x];
  else if (h < 240) [red, green, blue] = [0, x, c];
  else if (h < 300) [red, green, blue] = [x, 0, c];
  else [red, green, blue] = [c, 0, x];

  return {
    r: (red + m) * 255,
    g: (green + m) * 255,
    b: (blue + m) * 255,
  };
}

function relativeLuminance({ r, g, b }: Rgb): number {
  const channel = (value: number) => {
    const normalized = value / 255;
    return normalized <= 0.03928
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function fallbackAccent(genre: string | null | undefined): string {
  if (!genre) return "#b8ad98";
  return FALLBACK_BY_GENRE[genre.trim().toLowerCase()] ?? "#b8ad98";
}

/** Expands a base color into the five tokens the report uses. */
export function accentThemeFromHex(hex: string): AccentTheme {
  const parsed = parseHex(hex) ?? parseHex("#b8ad98")!;
  const [hue, rawSaturation, rawLightness] = rgbToHsl(parsed);
  const saturation = clamp(rawSaturation, 0.28, 0.62);
  const lightness = clamp(rawLightness, 0.42, 0.66);

  const baseRgb = hslToRgb(hue, saturation, lightness);
  const brightRgb = hslToRgb(
    hue,
    clamp(saturation + 0.04, 0, 0.7),
    clamp(lightness + 0.18, 0, 0.86)
  );
  const deepRgb = hslToRgb(
    hue,
    clamp(saturation, 0.2, 0.6),
    clamp(lightness - 0.16, 0.18, 0.55)
  );

  return {
    base: rgbToHex(baseRgb),
    bright: rgbToHex(brightRgb),
    deep: rgbToHex(deepRgb),
    ink: relativeLuminance(baseRgb) > 0.42 ? "#141210" : "#fff8ec",
    glow: `rgba(${Math.round(baseRgb.r)}, ${Math.round(baseRgb.g)}, ${Math.round(
      baseRgb.b
    )}, 0.2)`,
  };
}

/**
 * Picks the most common vivid hue from the poster. Posters are heavily
 * graded, so near-black, near-white and desaturated pixels are ignored.
 */
export async function extractAccentFromPoster(
  posterUrl: string | null | undefined
): Promise<string | null> {
  if (!posterUrl) return null;

  try {
    const response = await fetch(posterUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Safari/537.36",
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
        Referer: "https://letterboxd.com/",
      },
      signal: AbortSignal.timeout(POSTER_ACCENT_TIMEOUT_MS),
    });

    if (!response.ok) return null;

    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.byteLength === 0 || buffer.byteLength > MAX_POSTER_BYTES) {
      return null;
    }

    const { data, info } = await sharp(buffer)
      .resize(48, 72, { fit: "inside" })
      .removeAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const channels = info.channels;
    const buckets = new Map<
      number,
      { weight: number; r: number; g: number; b: number }
    >();
    let totalWeight = 0;

    for (let index = 0; index < data.length; index += channels) {
      const r = data[index];
      const g = data[index + 1];
      const b = data[index + 2];
      const max = Math.max(r, g, b);
      const min = Math.min(r, g, b);
      const lightness = (max + min) / 510;
      const saturation = max === 0 ? 0 : (max - min) / max;

      if (lightness < 0.12 || lightness > 0.82 || saturation < 0.18) continue;

      const weight = saturation * (1 - Math.abs(lightness - 0.46));
      if (weight <= 0) continue;

      const [hue] = rgbToHsl({ r, g, b });
      const bucket = Math.round(hue / 15) % 24;
      const current = buckets.get(bucket) ?? { weight: 0, r: 0, g: 0, b: 0 };
      current.weight += weight;
      current.r += r * weight;
      current.g += g * weight;
      current.b += b * weight;
      buckets.set(bucket, current);
      totalWeight += weight;
    }

    if (totalWeight < 4) return null;

    let best: { weight: number; r: number; g: number; b: number } | null = null;
    for (const bucket of buckets.values()) {
      if (!best || bucket.weight > best.weight) best = bucket;
    }
    if (!best) return null;

    return rgbToHex({
      r: best.r / best.weight,
      g: best.g / best.weight,
      b: best.b / best.weight,
    });
  } catch {
    return null;
  }
}

export async function buildAccentTheme(options: {
  posterUrl?: string | null;
  genre?: string | null;
}): Promise<AccentTheme> {
  const extracted = await extractAccentFromPoster(options.posterUrl);
  return accentThemeFromHex(extracted ?? fallbackAccent(options.genre));
}
