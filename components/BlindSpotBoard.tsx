"use client";

import { motion } from "framer-motion";
import type { BlindSpot } from "@/lib/insights/types";
import { PosterImage } from "./PosterImage";
import { SectionHeading } from "./SectionHeading";

const smoothEase = [0.16, 1, 0.3, 1] as const;

function kindLabel(spot: BlindSpot): string {
  switch (spot.kind) {
    case "decade":
      return "Missing decade";
    case "language":
      return "Language skew";
    case "director":
      return "Unfinished director";
  }
}

function sampleLabel(spot: BlindSpot): string {
  return spot.sampleSize === null
    ? "Full library"
    : `${spot.sampleSize}-film sample`;
}

function fallbackLabel(spot: BlindSpot): string {
  if (spot.kind === "decade") {
    return `Browse the ${spot.target} on Letterboxd`;
  }
  if (spot.kind === "language") {
    return spot.target
      ? `Browse ${spot.target} films on Letterboxd`
      : "Browse non-English films on Letterboxd";
  }
  return `See ${spot.target}'s filmography on Letterboxd`;
}

function FixCard({ spot }: { spot: BlindSpot }) {
  const fix = spot.fix;

  if (!fix) {
    if (spot.aiPick) {
      const searchHref = `https://letterboxd.com/search/${encodeURIComponent(
        spot.aiPick.year
          ? `${spot.aiPick.title} ${spot.aiPick.year}`
          : spot.aiPick.title
      )}/`;

      return (
        <div className="flex flex-col gap-3 border border-line bg-surface-subtle p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-accent">
              AI suggestion
            </span>
            <span className="font-mono text-[8px] uppercase tracking-[0.1em] text-faint">
              Outside watchlist
            </span>
          </div>
          <div>
            <a
              href={searchHref}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium leading-snug text-ivory/90 transition-colors hover:text-accent-bright"
            >
              {spot.aiPick.title}
              {spot.aiPick.year !== null && (
                <span className="text-faint"> ({spot.aiPick.year})</span>
              )}{" "}
              ↗
            </a>
            <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
              dir. {spot.aiPick.director}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {spot.aiPick.why}
            </p>
          </div>
          {spot.fallbackHref && (
            <a
              href={spot.fallbackHref}
              target="_blank"
              rel="noreferrer"
              className="border-t border-line pt-2 font-mono text-[8px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-accent-bright"
            >
              {fallbackLabel(spot)} ↗
            </a>
          )}
        </div>
      );
    }

    return spot.fallbackHref ? (
      <a
        href={spot.fallbackHref}
        target="_blank"
        rel="noreferrer"
        className="group flex min-h-[5.5rem] flex-col justify-between border border-dashed border-line bg-surface-subtle/50 p-3 transition-colors hover:border-accent/40"
      >
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
          No credible fix yet
        </span>
        <span className="mt-3 text-sm leading-snug text-ivory/75 transition-colors group-hover:text-accent-bright">
          {fallbackLabel(spot)} ↗
        </span>
      </a>
    ) : (
      <div className="flex min-h-[5.5rem] flex-col justify-between border border-dashed border-line bg-surface-subtle/50 p-3">
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
          No credible fix yet
        </span>
        <span className="mt-3 text-sm leading-snug text-muted">
          The watchlist and circle canon have no match for this edge.
        </span>
      </div>
    );
  }

  return (
    <a
      href={`https://letterboxd.com/film/${fix.slug}/`}
      target="_blank"
      rel="noreferrer"
      className="group flex gap-3 border border-line bg-surface-subtle p-3 transition-colors hover:border-accent/40"
    >
      <div className="relative h-[4.5rem] w-12 shrink-0 overflow-hidden border border-line bg-surface-inset">
        {fix.posterUrl ? (
          <PosterImage
            src={fix.posterUrl}
            alt={`${fix.title} poster`}
            fill
            sizes="48px"
            className="object-cover grayscale-[0.3]"
          />
        ) : (
          <span className="flex h-full items-center justify-center px-1 text-center font-mono text-[8px] uppercase leading-tight text-ivory/45">
            {fix.title}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-accent">
          {fix.source === "watchlist" ? "Watchlist" : "Circle canon"}
        </p>
        <p className="mt-1 line-clamp-2 text-sm leading-snug text-ivory/85 transition-colors group-hover:text-ivory">
          {fix.title}
          {fix.year !== null && (
            <span className="text-faint"> ({fix.year})</span>
          )}
        </p>
        <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-faint">
          {fix.note}
        </p>
      </div>
    </a>
  );
}

const CARD_SPANS = [
  "md:col-span-5",
  "md:col-span-4",
  "md:col-span-3",
];

function cardSpanFor(total: number, index: number): string {
  if (total === 1) return "md:col-span-8";
  if (total === 2) return "md:col-span-6";
  return CARD_SPANS[index] ?? "md:col-span-4";
}

export function BlindSpotBoard({ spots }: { spots: BlindSpot[] }) {
  return (
    <section aria-labelledby="blindspots-heading">
      <SectionHeading
        index="05"
        label="The blind spots"
        title={
          <span id="blindspots-heading">
            What the map leaves out.
          </span>
        }
        meta={`${spots.length} ${spots.length === 1 ? "edge" : "edges"} / watchlist & circle fixes`}
      />

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        Gaps are measured against the full library or the enriched sample, and
        labelled accordingly. A fix comes from your watchlist or the circle
        canon; when neither has a credible match, the card links to Letterboxd
        instead of inventing a pick.
      </p>

      <div className="mt-7 grid gap-4 md:grid-cols-12">
        {spots.map((spot, index) => (
          <motion.article
            key={spot.kind}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.7,
              ease: smoothEase,
              delay: index * 0.06,
            }}
            className={`flex h-full flex-col border border-line bg-surface-base/60 p-5 ${cardSpanFor(spots.length, index)}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
                {kindLabel(spot)}
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
                {sampleLabel(spot)}
              </span>
            </div>

            <h3 className="mt-4 font-sans text-2xl font-semibold uppercase leading-[0.98] tracking-[-0.03em] text-ivory">
              {spot.label}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {spot.evidence}
            </p>

            <div className="mt-auto pt-5">
              <FixCard spot={spot} />
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
