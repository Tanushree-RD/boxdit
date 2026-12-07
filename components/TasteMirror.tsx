"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type {
  CircleAnalysis,
  SharedFilm,
  TasteTwin,
} from "@/lib/insights/types";

const smoothEase = [0.16, 1, 0.3, 1] as const;

function formatRating(value: number | null): string {
  return value === null ? "—" : `${value.toFixed(2)}★`;
}

function formatYear(value: number | null): string {
  return value === null ? "—" : String(Math.round(value));
}

function formatRate(value: number | null): string {
  return value === null ? "—" : `${Math.round(value * 100)}%`;
}

function MemberAvatar({
  src,
  name,
  size = 52,
}: {
  src: string | null;
  name: string;
  size?: number;
}) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";

  if (!src) {
    return (
      <div
        aria-hidden="true"
        className="flex shrink-0 items-center justify-center rounded-full border border-line bg-white/[0.04] font-display text-lg text-ivory/70"
        style={{ width: size, height: size }}
      >
        {initial}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={`${name} avatar`}
      width={size}
      height={size}
      unoptimized
      className="shrink-0 rounded-full border border-line object-cover"
      style={{ width: size, height: size }}
    />
  );
}

function SharedFilmCell({ film }: { film: SharedFilm }) {
  return (
    <div className="min-w-0">
      <div className="relative aspect-[2/3] overflow-hidden rounded-md border border-line bg-white/[0.03]">
        {film.posterUrl ? (
          <Image
            src={film.posterUrl}
            alt={`${film.title} poster`}
            fill
            sizes="120px"
            unoptimized
            className="object-cover"
          />
        ) : (
          <span className="flex h-full items-center justify-center px-2 text-center font-display text-xs italic leading-tight text-ivory/45">
            {film.title}
          </span>
        )}
      </div>
      <p className="mt-1.5 truncate text-[11px] leading-tight text-ivory/75">
        {film.title}
      </p>
      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-faint">
        you {film.yourRating.toFixed(1)} · them {film.theirRating.toFixed(1)}
      </p>
    </div>
  );
}

function TwinCard({
  match,
  kind,
}: {
  match: TasteTwin;
  kind: "twin" | "opposite" | "closest";
}) {
  const label =
    kind === "twin"
      ? "Taste twin"
      : kind === "opposite"
        ? "Taste opposite"
        : "Closest overlap";

  const alignment = Math.round(match.alignment * 100);
  const sharedLabel = `${match.sharedCount} shared ${
    match.sharedCount === 1 ? "rating" : "ratings"
  }`;

  return (
    <article className="flex flex-col rounded-2xl border border-line bg-[#0b0c0e]/60 p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <MemberAvatar src={match.avatar} name={match.displayName} />
          <div className="min-w-0">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
              {label}
            </p>
            <p className="mt-1 truncate font-display text-xl font-light leading-tight text-ivory">
              {match.displayName}
            </p>
            <a
              href={`https://letterboxd.com/${match.username}/`}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[10px] tracking-[0.04em] text-faint transition-colors hover:text-accent-bright"
            >
              @{match.username}
            </a>
          </div>
        </div>

        <div className="shrink-0 text-right">
          <p className="font-display text-4xl font-light leading-none tracking-tight text-ivory">
            {alignment}
            <span className="text-lg text-accent">%</span>
          </p>
          <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
            aligned
          </p>
        </div>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-muted">
        Agreed within half a star on{" "}
        <span className="text-ivory/85">
          {match.alignedCount} of {sharedLabel}
        </span>
        .
        {kind === "closest" && (
          <span className="text-faint">
            {" "}
            Below the four-rating threshold for a twin.
          </span>
        )}
      </p>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {match.sharedFilms.map((film) => (
          <SharedFilmCell key={film.slug} film={film} />
        ))}
      </div>
    </article>
  );
}

function EmptyOverlap({ circle }: { circle: CircleAnalysis }) {
  const message =
    circle.you.ratedCount === 0
      ? "Your public diary has no star ratings in the RSS window, so there is nothing to compare yet."
      : `None of the ${circle.responded} diaries we read share a rated film with you yet. The Mirror needs at least one common rating.`;

  return (
    <div className="rounded-2xl border border-dashed border-line bg-white/[0.01] p-6 sm:col-span-2 sm:p-8">
      <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
        No reflection yet
      </p>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">{message}</p>
    </div>
  );
}

function ComparisonTable({ circle }: { circle: CircleAnalysis }) {
  const rows = [
    {
      label: "Mean rating",
      you: formatRating(circle.you.meanRating),
      circle: formatRating(circle.circleAverages.meanRating),
    },
    {
      label: "Median release year",
      you: formatYear(circle.you.medianYear),
      circle: formatYear(circle.circleAverages.medianYear),
    },
    {
      label: "Rewatch rate",
      you: formatRate(circle.you.rewatchRate),
      circle: formatRate(circle.circleAverages.rewatchRate),
    },
  ];

  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[22rem] border-collapse text-left">
        <thead>
          <tr className="border-b border-line">
            <th className="pb-2 font-mono text-[8px] font-normal uppercase tracking-[0.18em] text-faint">
              Measure
            </th>
            <th className="pb-2 text-right font-mono text-[8px] font-normal uppercase tracking-[0.18em] text-accent/80">
              You
            </th>
            <th className="pb-2 text-right font-mono text-[8px] font-normal uppercase tracking-[0.18em] text-faint">
              Circle
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-line last:border-0">
              <td className="py-3 text-sm text-muted">{row.label}</td>
              <td className="py-3 text-right font-mono text-xs text-ivory/90">
                {row.you}
              </td>
              <td className="py-3 text-right font-mono text-xs text-ivory/70">
                {row.circle}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TasteMirror({ circle }: { circle: CircleAnalysis }) {
  const { twin, opposite, closestOverlap, yourRank } = circle;

  return (
    <section aria-labelledby="mirror-heading">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <span className="eyebrow eyebrow-dot eyebrow-accent">The Mirror</span>
          <h2
            id="mirror-heading"
            className="mt-3 font-display text-4xl font-light leading-none tracking-tight text-ivory sm:text-5xl"
          >
            Taste is social.
          </h2>
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
          {circle.responded} of {circle.sampled} diaries read
          <span className="mx-2 text-line-strong">/</span>
          {circle.totalFollowing.toLocaleString()} following
        </p>
      </div>

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        We read the public RSS diaries of {circle.sampled} people you follow and
        compared their star ratings with yours. No follower counts, no
        popularity contest — just the films you both rated.
      </p>

      <div className="mt-7 grid gap-4 md:grid-cols-2">
        {twin ? (
          <TwinCard match={twin} kind="twin" />
        ) : closestOverlap ? (
          <TwinCard match={closestOverlap} kind="closest" />
        ) : (
          <EmptyOverlap circle={circle} />
        )}

        {twin && opposite ? <TwinCard match={opposite} kind="opposite" /> : null}
      </div>

      {twin && !opposite && (
        <p className="mt-3 text-sm leading-relaxed text-faint">
          No clear opposite yet: another member needs at least four shared
          ratings and a meaningfully different score.
        </p>
      )}

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: smoothEase }}
        className="mt-8 rounded-2xl border border-line bg-white/[0.015] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow">You vs. your circle</p>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
            {circle.circleAverages.comparableMembers} comparable{" "}
            {circle.circleAverages.comparableMembers === 1 ? "diary" : "diaries"}
            <span className="mx-2 text-line-strong">/</span>
            {circle.circleAverages.ratedEntries} rated entries
          </p>
        </div>

        <ComparisonTable circle={circle} />

        <div className="mt-5 border-t border-line pt-4">
          {yourRank ? (
            <p className="text-sm leading-relaxed text-ivory/80">
              You are the{" "}
              <span className="text-accent-bright">
                {yourRank.label.toLowerCase()}
              </span>{" "}
              among {yourRank.of} comparable diaries, including yours.
            </p>
          ) : circle.you.ratedCount === 0 ? (
            <p className="text-sm leading-relaxed text-muted">
              Your public diary has no ratings in this window, so there is no
              generosity rank to compute yet.
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-muted">
              A rank appears once at least five circle diaries have three or
              more ratings. So far: {circle.circleAverages.comparableMembers}.
            </p>
          )}
        </div>
      </motion.div>
    </section>
  );
}
