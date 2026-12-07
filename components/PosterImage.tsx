"use client";

import Image, { type ImageProps } from "next/image";

const FALLBACK_POSTER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 300"><rect width="200" height="300" fill="#141416"/><g fill="#6f6a60" font-family="monospace" font-size="9" letter-spacing="2" text-anchor="middle"><text x="100" y="146">NO POSTER</text><text x="100" y="162">ON FILE</text></g></svg>',
  );

/**
 * Poster image with a guaranteed local fallback. Some Letterboxd CDN
 * responses are blocked by cross-origin read protection; without this the
 * frame collapses to raw alt text inside the contact sheet.
 */
export function PosterImage({ alt, ...props }: ImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      unoptimized
      onError={(event) => {
        const image = event.currentTarget;
        if (image.dataset.posterFallback === "true") return;
        image.dataset.posterFallback = "true";
        image.removeAttribute("srcset");
        image.src = FALLBACK_POSTER;
      }}
    />
  );
}
