"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { BlindSpot } from "@/lib/insights/types";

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
    return spot.fallbackHref ? (
      <a
        href={spot.fallbackHref}
        target="_blank"
        rel="noreferrer"
        className="group flex min-h-[5.5rem] flex-col justify-between rounded-xl border border-dashed border-line bg-white/[0.01] p-3 transition-colors hover:border-accent/30"
      >
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
          No credible fix yet
        </span>
        <span className="mt-3 text-sm leading-snug text-ivory/75 transition-colors group-hover:text-accent-bright">
          {fallbackLabel(spot)} ↗
        </span>
      </a>
    ) : (
      <div className="flex min-h-[5.5rem] flex-col justify-between rounded-xl border border-dashed border-line bg-white/[0.01] p-3">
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
      className="group flex gap-3 rounded-xl border border-line bg-white/[0.02] p-3 transition-colors hover:border-accent/30"
    >
      <div className="relative h-[4.5rem] w-12 shrink-0 overflow-hidden rounded-md border border-line bg-white/[0.03]">
        {fix.posterUrl ? (
          <Image
            src={fix.posterUrl}
            alt={`${fix.title} poster`}
            fill
            sizes="48px"
            unoptimized
            className="object-cover"
          />
        ) : (
          <span className="flex h-full items-center justify-center px-1 text-center font-display text-[9px] italic leading-tight text-ivory/45">
            {fix.title}
          </span>
        )}
      </div>

      <div className="min-w-0">
        <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-accent/80">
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

export function BlindSpotBoard({ spots }: { spots: BlindSpot[] }) {
  return (
    <section aria-labelledby="blindspots-heading">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <span className="eyebrow eyebrow-dot eyebrow-accent">
            The blind spots
          </span>
          <h2
            id="blindspots-heading"
            className="mt-3 font-display text-4xl font-light leading-none tracking-tight text-ivory sm:text-5xl"
          >
            What the map leaves out.
          </h2>
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
          {spots.length} {spots.length === 1 ? "edge" : "edges"}
        </p>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        Gaps are measured against the full library or the enriched sample, and
        labelled accordingly. A fix comes from your watchlist or the circle
        canon; when neither has a credible match, the card links to Letterboxd
        instead of inventing a pick.
      </p>

      <div className="mt-7 grid gap-4 md:grid-cols-3">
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
            className="flex h-full flex-col rounded-2xl border border-line bg-[#0b0c0e]/50 p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent/80">
                {kindLabel(spot)}
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
                {sampleLabel(spot)}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-light leading-tight text-ivory">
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
