import Image from "next/image";
import Link from "next/link";
import { TOP_FILMS } from "@/lib/landing/sample";

const CANON_URL = "https://letterboxd.com/films/by/rating/";

function PosterRow({
  posters,
  reverse = false,
  compact = false,
}: {
  posters: typeof TOP_FILMS;
  reverse?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="marquee-shell overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <div
        className={`flex w-max ${reverse ? "marquee-row-reverse" : "marquee-row"}`}
      >
        {[0, 1].map((set) => (
          <div
            key={set}
            className="flex gap-2.5 pr-2.5 sm:gap-3 sm:pr-3"
            aria-hidden={set === 1}
          >
            {posters.map((poster) => (
              <div
                key={`${set}-${poster.slug}`}
                className={`group relative shrink-0 ${
                  compact
                    ? "w-[4.4rem] sm:w-20 md:w-24"
                    : "w-[7.3rem] sm:w-32 md:w-[8.75rem]"
                }`}
              >
                <a
                  href={`https://letterboxd.com/film/${poster.slug}/`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${poster.title} (${poster.year}), rated ${poster.rating.toFixed(
                    2,
                  )} on Letterboxd`}
                  className={`block overflow-hidden border border-line bg-surface-base transition-all duration-500 hover:border-line-strong hover:shadow-[0_22px_50px_-28px_rgba(0,0,0,0.55)] ${
                    compact ? "rounded-[0.2rem]" : "rounded-[0.45rem]"
                  }`}
                >
                  <div className="relative aspect-[2/3] overflow-hidden bg-surface-inset">
                    <Image
                      src={poster.src}
                      alt={set === 0 ? `${poster.title} poster` : ""}
                      width={600}
                      height={900}
                      sizes={compact ? "96px" : "140px"}
                      className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.045] ${
                        compact
                          ? "opacity-35 grayscale group-hover:opacity-90 group-hover:grayscale-0"
                          : "opacity-100"
                      }`}
                    />

                    {!compact && (
                      <>
                        <div className="pointer-events-none absolute inset-0 media-scrim opacity-80" />
                        <span className="pointer-events-none absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full border border-on-media/20 bg-ink/70 px-1.5 py-0.5 font-mono text-[7px] leading-none text-on-media backdrop-blur-md">
                          <span aria-hidden="true" className="text-accent-bright">
                            ★
                          </span>
                          {poster.rating.toFixed(2)}
                        </span>
                        <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-2 font-mono text-[7px] uppercase tracking-[0.12em] text-on-media/0 transition-colors duration-300 group-hover:text-on-media/80">
                          View film
                          <span aria-hidden="true">↗</span>
                        </span>
                      </>
                    )}
                  </div>

                  {!compact && (
                    <div className="border-t border-line px-2 py-2">
                      <p className="truncate text-[10.5px] font-medium leading-tight text-foreground">
                        {poster.title}
                      </p>
                      <p className="mt-1 truncate font-mono text-[7px] uppercase tracking-[0.12em] text-faint">
                        {poster.year} · dir. {poster.director}
                      </p>
                    </div>
                  )}
                </a>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PosterMarquee() {
  const reversed = [...TOP_FILMS].reverse();
  const yearRange = `${Math.min(...TOP_FILMS.map((film) => film.year))} — ${Math.max(
    ...TOP_FILMS.map((film) => film.year),
  )}`;

  return (
    <section
      aria-label="The highest-rated films on Letterboxd"
      className="relative overflow-hidden border-y border-line py-8 sm:py-10"
    >
      <div className="mx-auto mb-5 flex w-full max-w-7xl flex-wrap items-end justify-between gap-3 px-5 sm:mb-6 sm:px-8">
        <div>
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
            <span className="h-px w-5 bg-accent" />
            The canon <span className="text-accent">/</span> highest rated
          </p>
          <p className="mt-1.5 font-display text-lg italic leading-tight text-foreground sm:text-xl">
            Films that earned their place.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-faint sm:inline">
            {TOP_FILMS.length} films · {yearRange}
          </span>
          <Link
            href="/report/da7e"
            className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent-bright"
          >
            See a live library ↗
          </Link>
        </div>
      </div>

      <div className="space-y-3">
        <PosterRow posters={TOP_FILMS} />
        <PosterRow posters={reversed} reverse compact />
      </div>

      <div className="mx-auto mt-4 flex w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
          Poster art via Letterboxd
        </p>
        <a
          href={CANON_URL}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint transition-colors hover:text-accent-bright"
        >
          Browse the highest rated ↗
        </a>
      </div>
    </section>
  );
}
