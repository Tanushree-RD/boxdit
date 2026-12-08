"use client";

import type { CanonFilm } from "@/lib/insights/types";
import { PosterImage } from "./PosterImage";
import { SectionHeading } from "./SectionHeading";

function CanonCard({ film, scannedCount }: { film: CanonFilm; scannedCount: number }) {
  return (
    <a
      href={`https://letterboxd.com/film/${film.slug}/`}
      target="_blank"
      rel="noreferrer"
      className="group w-[8.5rem] shrink-0 sm:w-[9.5rem]"
    >
      <div className="relative aspect-[2/3] overflow-hidden border border-line bg-surface-inset transition-colors duration-300 group-hover:border-line-strong">
        {film.posterUrl ? (
          <PosterImage
            src={film.posterUrl}
            alt={`${film.title} poster`}
            fill
            sizes="152px"
            className="object-cover grayscale-[0.35] transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
          />
        ) : (
          <span className="flex h-full items-center justify-center px-3 text-center font-mono text-[10px] uppercase leading-tight text-ivory/45">
            {film.title}
          </span>
        )}

        <span
          className="absolute left-1.5 top-1.5 bg-ink/80 px-1.5 py-0.5 font-mono text-[8px] tracking-[0.06em] text-on-media/85"
          title={`Seen by ${film.memberCount} of ${scannedCount} scanned diaries`}
        >
          {film.memberCount} of {scannedCount}
        </span>
      </div>

      <p className="mt-2 line-clamp-2 text-sm leading-snug text-ivory/85 transition-colors group-hover:text-ivory">
        {film.title}
      </p>
      <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.1em] text-faint">
        {film.year ?? "Year unknown"}
        {film.averageCircleRating !== null && (
          <span> · {film.averageCircleRating.toFixed(1)}★ avg</span>
        )}
      </p>
    </a>
  );
}

export function CircleCanon({
  canon,
  scannedCount,
}: {
  canon: CanonFilm[];
  scannedCount: number;
}) {
  return (
    <section aria-labelledby="canon-heading">
      <SectionHeading
        index="03"
        label="The circle canon"
        title={
          <span id="canon-heading">
            What they logged without you.
          </span>
        }
        meta={`${canon.length} ${canon.length === 1 ? "film" : "films"} / ${scannedCount} diaries scanned`}
      />

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        Films logged by at least two of the public diaries we read, and absent
        from your library. Counts are distinct people, not diary entries.
      </p>

      {canon.length > 0 ? (
        <div className="mt-7 flex gap-3 overflow-x-auto pb-3 [scrollbar-width:thin]">
          {canon.map((film) => (
            <CanonCard
              key={film.slug}
              film={film}
              scannedCount={scannedCount}
            />
          ))}
        </div>
      ) : (
        <div className="mt-7 border border-dashed border-line bg-surface-subtle/50 p-6 sm:p-8">
          <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
            No shared blind spot yet
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
            A film needs to appear in at least two of the {scannedCount} diaries
            we read and be missing from your library. This circle has not
            surfaced one in the current RSS window.
          </p>
        </div>
      )}
    </section>
  );
}
