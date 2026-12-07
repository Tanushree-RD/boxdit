/* eslint-disable @next/next/no-img-element -- Satori renders these to PNG; next/image is not available inside ImageResponse. */
import type { ReactNode } from "react";
import { ImageResponse } from "next/og";
import { getProfileReport } from "@/lib/services/profileReport";
import type { AccentTheme, TasteTwin } from "@/lib/insights/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const WIDTH = 1080;
const HEIGHT = 1920;
const MAX_IMAGE_BYTES = 4_000_000;

const DEFAULT_ACCENT: AccentTheme = {
  base: "#c6bca9",
  bright: "#e6dece",
  deep: "#8e8576",
  ink: "#141210",
  glow: "rgba(198, 188, 169, 0.2)",
};

const IVORY = "#f2eee5";
const MUTED = "rgba(242, 238, 229, 0.6)";
const FAINT = "rgba(242, 238, 229, 0.36)";
const LINE = "rgba(242, 238, 229, 0.12)";

function truncate(value: string, max: number): string {
  const clean = value
    .replace(/\s+/g, " ")
    .replace(/★/g, " / 5")
    .replace(/½/g, " 1/2")
    .trim();
  if (clean.length <= max) return clean;
  return `${clean.slice(0, max - 1).trimEnd()}…`;
}

async function loadImage(url: string | null | undefined): Promise<string | null> {
  if (!url) return null;

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Safari/537.36",
        Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
        Referer: "https://letterboxd.com/",
      },
      signal: AbortSignal.timeout(6_000),
    });

    if (!response.ok) return null;

    const type = response.headers.get("content-type")?.split(";")[0] ?? "image/jpeg";
    if (!type.startsWith("image/")) return null;

    const buffer = Buffer.from(await response.arrayBuffer());
    if (buffer.byteLength === 0 || buffer.byteLength > MAX_IMAGE_BYTES) {
      return null;
    }

    return `data:${type};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

function twinLabel(twin: TasteTwin, hasTwin: boolean): string {
  if (!hasTwin) return "Closest overlap";
  return `${twin.sharedCount} shared ${twin.sharedCount === 1 ? "rating" : "ratings"}`;
}

function Label({
  children,
  color = FAINT,
  style,
}: {
  children: ReactNode;
  color?: string;
  style?: Record<string, string | number>;
}) {
  return (
    <div
      style={{
        display: "flex",
        fontFamily: "monospace",
        fontSize: 17,
        letterSpacing: 4,
        textTransform: "uppercase",
        color,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

interface ShareCardProps {
  profile: {
    displayName: string;
    username: string;
    avatar: string | null;
  };
  analytics: {
    verdict: { headline: string; basis: string[] };
    accent?: AccentTheme;
    circle?: {
      responded: number;
      twin: TasteTwin | null;
      closestOverlap: TasteTwin | null;
      circleAverages: { comparableMembers: number };
    } | null;
    signatureFilm?: {
      title: string;
      year: number | null;
      userRating: number | null;
      reasons: string[];
      sampleSize: number;
    } | null;
    blindSpots?: Array<{
      label: string;
      evidence: string;
      fix: { title: string; source: "watchlist" | "circle" } | null;
    }>;
  };
  posterData: string | null;
  avatarData: string | null;
  sharedFilms: Array<{
    title: string;
    yourRating: number;
    theirRating: number;
    posterData: string | null;
  }>;
}

function ShareCard({
  profile,
  analytics,
  posterData,
  avatarData,
  sharedFilms,
}: ShareCardProps) {
  const accent = analytics.accent ?? DEFAULT_ACCENT;
  const twin = analytics.circle?.twin ?? analytics.circle?.closestOverlap ?? null;
  const hasTwin = Boolean(analytics.circle?.twin);
  const signature = analytics.signatureFilm ?? null;
  const blindSpot = analytics.blindSpots?.[0] ?? null;
  const initial = profile.displayName.trim().charAt(0).toUpperCase() || "?";
  const alignment = twin ? Math.round(twin.alignment * 100) : null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: "#08080a",
        color: IVORY,
        padding: "64px 72px 52px",
        position: "relative",
        fontFamily: "sans-serif",
      }}
    >
      {/* Accent edge */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          backgroundColor: accent.base,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 8,
          right: 0,
          width: 420,
          height: 420,
          backgroundImage: `linear-gradient(135deg, ${accent.glow}, transparent 68%)`,
        }}
      />

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${LINE}`,
          paddingBottom: 18,
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              width: 10,
              height: 10,
              backgroundColor: accent.base,
              marginRight: 14,
            }}
          />
          <Label color={accent.base} style={{ letterSpacing: 5 }}>
            Boxdit / Taste sheet
          </Label>
        </div>
        <Label style={{ letterSpacing: 3 }}>@{profile.username}</Label>
      </div>

      <div style={{ display: "flex", flexDirection: "column", marginTop: 46 }}>
        <Label style={{ letterSpacing: 5 }}>The collected cinema of</Label>
        <div
          style={{
            display: "flex",
            marginTop: 12,
            fontSize: profile.displayName.length > 18 ? 76 : 94,
            fontWeight: 700,
            lineHeight: 0.94,
            letterSpacing: -4,
            textTransform: "uppercase",
            maxWidth: 900,
          }}
        >
          {truncate(profile.displayName, 42)}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: 32,
          borderLeft: `4px solid ${accent.base}`,
          paddingLeft: 24,
          maxWidth: 860,
        }}
      >
        <Label style={{ letterSpacing: 5 }}>Verdict</Label>
        <div
          style={{
            display: "flex",
            marginTop: 10,
            fontSize: 34,
            lineHeight: 1.32,
            color: "rgba(242, 238, 229, 0.9)",
          }}
        >
          {truncate(analytics.verdict.headline, 168)}
        </div>
      </div>

      {/* The Mirror */}
      <div style={{ display: "flex", flexDirection: "column", marginTop: 38 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `1px solid ${LINE}`,
            paddingBottom: 10,
          }}
        >
          <Label color={accent.base} style={{ letterSpacing: 5 }}>
            The Mirror / Taste twin
          </Label>
          {analytics.circle ? (
            <Label style={{ letterSpacing: 3 }}>
              {analytics.circle.circleAverages.comparableMembers} comparable diaries
            </Label>
          ) : null}
        </div>

        {twin ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginTop: 20,
              border: `1px solid ${LINE}`,
              backgroundColor: "#0d0e10",
              padding: 22,
            }}
          >
            {avatarData ? (
              <img
                src={avatarData}
                width={96}
                height={96}
                alt=""
                style={{
                  width: 96,
                  height: 96,
                  objectFit: "cover",
                  border: `1px solid ${LINE}`,
                }}
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 96,
                  height: 96,
                  border: `1px solid ${LINE}`,
                  backgroundColor: "rgba(255,255,255,0.04)",
                  fontSize: 34,
                  color: MUTED,
                }}
              >
                {initial}
              </div>
            )}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                marginLeft: 22,
                minWidth: 0,
              }}
            >
              <Label color={hasTwin ? accent.base : FAINT} style={{ letterSpacing: 4 }}>
                {hasTwin ? "Closest match in your circle" : "No twin yet — closest overlap"}
              </Label>
              <div
                style={{
                  display: "flex",
                  fontSize: 36,
                  fontWeight: 600,
                  marginTop: 6,
                }}
              >
                {truncate(twin.displayName, 28)}
              </div>
              <div
                style={{
                  display: "flex",
                  fontFamily: "monospace",
                  fontSize: 18,
                  color: MUTED,
                  marginTop: 4,
                }}
              >
                @{twin.username} / {twinLabel(twin, hasTwin)}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                marginLeft: 18,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 58,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: -2,
                  color: accent.bright,
                }}
              >
                {alignment}%
              </div>
              <Label style={{ letterSpacing: 3 }}>aligned</Label>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              marginTop: 20,
              border: `1px dashed ${LINE}`,
              padding: 24,
              fontSize: 24,
              color: MUTED,
            }}
          >
            No shared ratings with this circle yet. The Mirror needs at least one
            common rating before it can name a twin.
          </div>
        )}
      </div>

      {/* The Map */}
      <div style={{ display: "flex", flexDirection: "column", marginTop: 34 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `1px solid ${LINE}`,
            paddingBottom: 10,
          }}
        >
          <Label color={accent.base} style={{ letterSpacing: 5 }}>
            The Map / Signature film
          </Label>
          {signature ? (
            <Label style={{ letterSpacing: 3 }}>
              {signature.sampleSize} enriched rated films
            </Label>
          ) : null}
        </div>

        {signature ? (
          <div style={{ display: "flex", alignItems: "flex-start", marginTop: 20 }}>
            {posterData ? (
              <img
                src={posterData}
                width={210}
                height={315}
                alt=""
                style={{
                  width: 210,
                  height: 315,
                  objectFit: "cover",
                  border: `1px solid ${LINE}`,
                }}
              />
            ) : (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                  width: 210,
                  height: 315,
                  padding: 18,
                  border: `1px solid ${LINE}`,
                  backgroundColor: "#101114",
                  color: MUTED,
                  fontSize: 22,
                }}
              >
                <Label style={{ letterSpacing: 3 }}>No poster on file</Label>
              </div>
            )}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flexGrow: 1,
                marginLeft: 30,
                minWidth: 0,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 46,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: -2,
                  textTransform: "uppercase",
                }}
              >
                {truncate(signature.title, 48)}
              </div>
              <div
                style={{
                  display: "flex",
                  fontFamily: "monospace",
                  fontSize: 20,
                  color: MUTED,
                  marginTop: 10,
                }}
              >
                {signature.year ?? "Year unknown"}
                {signature.userRating !== null && (
                  <span style={{ color: accent.bright, marginLeft: 12 }}>
                    You rated it {signature.userRating.toFixed(1)} / 5
                  </span>
                )}
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 20,
                  fontSize: 24,
                  lineHeight: 1.42,
                  color: "rgba(242, 238, 229, 0.72)",
                  maxWidth: 540,
                }}
              >
                {truncate(signature.reasons[0] ?? "Closest to the centre of your rated library.", 150)}
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              marginTop: 20,
              border: `1px dashed ${LINE}`,
              padding: 24,
              fontSize: 24,
              color: MUTED,
            }}
          >
            Not enough enriched, rated films yet for a signature. The Map needs at
            least 30.
          </div>
        )}
      </div>

      {/* Blind spot */}
      <div style={{ display: "flex", flexDirection: "column", marginTop: 34 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: `1px solid ${LINE}`,
            paddingBottom: 10,
          }}
        >
          <Label color={accent.base} style={{ letterSpacing: 5 }}>
            The Map / Blind spot
          </Label>
          {blindSpot ? <Label style={{ letterSpacing: 3 }}>Missing from your library</Label> : null}
        </div>

        {blindSpot ? (
          <div style={{ display: "flex", flexDirection: "column", marginTop: 18 }}>
            <div
              style={{
                display: "flex",
                fontSize: 34,
                fontWeight: 600,
                color: accent.bright,
              }}
            >
              {truncate(blindSpot.label, 54)}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 10,
                fontSize: 24,
                lineHeight: 1.42,
                color: "rgba(242, 238, 229, 0.72)",
                maxWidth: 900,
              }}
            >
              {truncate(blindSpot.evidence, 168)}
            </div>
            {blindSpot.fix ? (
              <div
                style={{
                  display: "flex",
                  marginTop: 14,
                  fontFamily: "monospace",
                  fontSize: 18,
                  color: MUTED,
                }}
              >
                Next: {truncate(blindSpot.fix.title, 50)} /{" "}
                {blindSpot.fix.source === "watchlist" ? "already on your watchlist" : "from your circle canon"}
              </div>
            ) : (
              <div
                style={{
                  display: "flex",
                  marginTop: 14,
                  fontFamily: "monospace",
                  fontSize: 18,
                  color: MUTED,
                }}
              >
                Next: browse the gap on Letterboxd
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              marginTop: 18,
              border: `1px dashed ${LINE}`,
              padding: 24,
              fontSize: 24,
              color: MUTED,
            }}
          >
            No blind spot surfaced in this library. The map found no decade,
            language or director gap worth inventing one for.
          </div>
        )}
      </div>

      {sharedFilms.length > 0 && (
        <div style={{ display: "flex", flexDirection: "column", marginTop: 32 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `1px solid ${LINE}`,
              paddingBottom: 10,
            }}
          >
            <Label color={accent.base} style={{ letterSpacing: 5 }}>
              The Mirror / You both rated
            </Label>
            <Label style={{ letterSpacing: 3 }}>
              {twin?.sharedCount} shared{" "}
              {twin?.sharedCount === 1 ? "rating" : "ratings"}
            </Label>
          </div>

          <div style={{ display: "flex", marginTop: 18 }}>
            {sharedFilms.map((film, index) => (
              <div
                key={`${film.title}-${index}`}
                style={{
                  display: "flex",
                  flexGrow: 1,
                  flexBasis: 0,
                  marginRight: index === sharedFilms.length - 1 ? 0 : 18,
                  alignItems: "center",
                }}
              >
                {film.posterData ? (
                  <img
                    src={film.posterData}
                    width={96}
                    height={144}
                    alt=""
                    style={{
                      width: 96,
                      height: 144,
                      objectFit: "cover",
                      border: `1px solid ${LINE}`,
                    }}
                  />
                ) : (
                  <div
                    style={{
                      display: "flex",
                      width: 96,
                      height: 144,
                      border: `1px dashed ${LINE}`,
                      backgroundColor: "#101114",
                    }}
                  />
                )}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    marginLeft: 14,
                    minWidth: 0,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      fontSize: 18,
                      lineHeight: 1.15,
                      textTransform: "uppercase",
                      fontWeight: 600,
                    }}
                  >
                    {truncate(film.title, 24)}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      fontFamily: "monospace",
                      fontSize: 14,
                      lineHeight: 1.5,
                      color: MUTED,
                      marginTop: 6,
                    }}
                  >
                    you {film.yourRating.toFixed(1)} / them{" "}
                    {film.theirRating.toFixed(1)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: "flex", flexGrow: 1 }} />

      <div
        style={{
          display: "flex",
          borderTop: `1px solid ${LINE}`,
          borderBottom: `1px solid ${LINE}`,
          paddingTop: 20,
          paddingBottom: 20,
          marginTop: 30,
        }}
      >
        {analytics.verdict.basis.slice(0, 3).map((item, index) => (
          <div
            key={`${item}-${index}`}
            style={{
              display: "flex",
              flexDirection: "column",
              flexGrow: 1,
              flexBasis: 0,
              borderLeft: index === 0 ? "none" : `1px solid ${LINE}`,
              paddingLeft: index === 0 ? 0 : 22,
              paddingRight: 22,
            }}
          >
            <Label style={{ letterSpacing: 3 }}>On the sheet</Label>
            <div
              style={{
                display: "flex",
                marginTop: 8,
                fontSize: 22,
                lineHeight: 1.25,
                color: "rgba(242, 238, 229, 0.78)",
              }}
            >
              {truncate(item, 54)}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginTop: 20,
        }}
      >
        <Label style={{ letterSpacing: 4 }}>Boxdit / Data from Letterboxd</Label>
        <Label style={{ letterSpacing: 3 }}>Not affiliated with Letterboxd</Label>
      </div>
    </div>
  );
}

function ErrorCard({ handle }: { handle: string }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        backgroundColor: "#08080a",
        color: IVORY,
        padding: 72,
        justifyContent: "center",
        fontFamily: "sans-serif",
      }}
    >
      <Label color={DEFAULT_ACCENT.base} style={{ letterSpacing: 5 }}>
        Boxdit / Taste sheet
      </Label>
      <div
        style={{
          display: "flex",
          fontSize: 82,
          fontWeight: 700,
          lineHeight: 0.96,
          letterSpacing: -3,
          marginTop: 24,
          textTransform: "uppercase",
        }}
      >
        Nothing on the sheet for @{truncate(handle, 28)}.
      </div>
      <div style={{ display: "flex", fontSize: 28, color: MUTED, marginTop: 24 }}>
        This public Letterboxd profile could not be read.
      </div>
    </div>
  );
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ username: string }> },
) {
  const { username } = await params;
  const handle = decodeURIComponent(username.trim());
  const download = new URL(request.url).searchParams.get("download") === "1";
  const headers: Record<string, string> = {
    "Cache-Control": "public, max-age=3600, s-maxage=3600",
  };

  if (download) {
    headers["Content-Disposition"] =
      `attachment; filename="boxdit-${handle.replace(/[^a-z0-9_-]+/gi, "")}.png"`;
  } else {
    headers["Content-Disposition"] = "inline";
  }

  try {
    const report = await getProfileReport(handle);
    const { profile, analytics } = report;
    const twin = analytics.circle?.twin ?? analytics.circle?.closestOverlap ?? null;
    const sharedFilms = (twin?.sharedFilms ?? []).slice(0, 3);

    const [posterData, avatarData, ...sharedPosterData] = await Promise.all([
      loadImage(analytics.signatureFilm?.posterUrl),
      loadImage(twin?.avatar),
      ...sharedFilms.map((film) => loadImage(film.posterUrl)),
    ]);

    return new ImageResponse(
      <ShareCard
        profile={{
          displayName: profile.displayName,
          username: profile.username,
          avatar: profile.avatar,
        }}
        analytics={{
          verdict: analytics.verdict,
          accent: analytics.accent,
          circle: analytics.circle
            ? {
                responded: analytics.circle.responded,
                twin: analytics.circle.twin,
                closestOverlap: analytics.circle.closestOverlap,
                circleAverages: {
                  comparableMembers:
                    analytics.circle.circleAverages.comparableMembers,
                },
              }
            : null,
          signatureFilm: analytics.signatureFilm
            ? {
                title: analytics.signatureFilm.title,
                year: analytics.signatureFilm.year,
                userRating: analytics.signatureFilm.userRating,
                reasons: analytics.signatureFilm.reasons,
                sampleSize: analytics.signatureFilm.sampleSize,
              }
            : null,
          blindSpots: analytics.blindSpots?.map((spot) => ({
            label: spot.label,
            evidence: spot.evidence,
            fix: spot.fix
              ? { title: spot.fix.title, source: spot.fix.source }
              : null,
          })),
        }}
        posterData={posterData}
        avatarData={avatarData}
        sharedFilms={sharedFilms.map((film, index) => ({
          title: film.title,
          yourRating: film.yourRating,
          theirRating: film.theirRating,
          posterData: sharedPosterData[index] ?? null,
        }))}
      />,
      { width: WIDTH, height: HEIGHT, headers },
    );
  } catch {
    return new ImageResponse(<ErrorCard handle={handle} />, {
      width: WIDTH,
      height: HEIGHT,
      status: 404,
      headers,
    });
  }
}
