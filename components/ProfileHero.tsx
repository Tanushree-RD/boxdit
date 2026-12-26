"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { FilmItem } from "@/lib/scraper";
import type { CircleRank, Verdict } from "@/lib/insights/types";
import { PosterImage } from "./PosterImage";
import { ShareModal } from "./ShareModal";

interface ProfileHeroProps {
  displayName: string;
  username: string;
  avatar: string | null;
  verdict: Verdict;
  totalMovies: number;
  avgRating: number | null;
  favoriteDecade: string;
  diaryEntries: number;
  compiledAt: string;
  circleRank?: CircleRank | null;
  films: FilmItem[];
}

const FALLBACK_AVATAR =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";

const smoothEase = [0.16, 1, 0.3, 1] as const;

/** Every nth poster across the full library, so the strip reflects the archive. */
function selectContactStrip(films: FilmItem[], count = 12): FilmItem[] {
  const withPosters = films.filter((film) => film.posterUrl);
  if (withPosters.length <= count) return withPosters;

  const step = withPosters.length / count;
  return Array.from({ length: count }, (_, index) => {
    return withPosters[Math.floor(index * step)];
  });
}

function formatCompiledAt(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .format(date)
    .replace(/\//g, ".");
}

export function ProfileHero({
  displayName,
  username,
  avatar,
  verdict,
  totalMovies,
  avgRating,
  favoriteDecade,
  diaryEntries,
  compiledAt,
  circleRank,
  films,
}: ProfileHeroProps) {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const strip = selectContactStrip(films);

  const stats = [
    {
      label: "Films watched",
      value: totalMovies.toLocaleString(),
      note: "Catalogued titles",
    },
    {
      label: "Mean rating",
      value: avgRating ? avgRating.toFixed(2) : "—",
      note: "Rated diary entries",
      suffix: avgRating ? "★" : undefined,
    },
    {
      label: "Defining era",
      value: favoriteDecade,
      note: "Peak release decade",
    },
    {
      label: "Diary entries",
      value: diaryEntries.toLocaleString(),
      note: "Public RSS window",
    },
  ];

  return (
    <>
      <section className="relative pb-16 sm:pb-20">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-faint"
        >
          <span className="inline-flex items-center gap-2 text-accent">
            <span className="h-1.5 w-1.5 bg-accent" />
            Frame 001 / Cover
          </span>
          <span>
            Sheet 001 · {formatCompiledAt(compiledAt)}
          </span>
        </motion.div>

        <div className="grid gap-10 pt-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: smoothEase, delay: 0.05 }}
            className="min-w-0 lg:col-span-8"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-faint">
              The collected cinema of
            </p>
            <h1 className="mt-4 max-w-full break-words text-balance font-sans text-[clamp(3rem,8.6vw,7rem)] font-semibold uppercase leading-[0.84] tracking-[-0.065em] text-ivory">
              {displayName}
            </h1>

            <div className="mt-9 flex flex-col gap-5 border-y border-line py-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden border border-line bg-surface sm:h-20 sm:w-16">
                  <Image
                    src={avatar || FALLBACK_AVATAR}
                    alt={`${displayName} avatar`}
                    fill
                    sizes="64px"
                    className="object-cover grayscale-[0.25]"
                    priority
                    unoptimized
                  />
                  <span className="absolute bottom-0 left-0 bg-ink/85 px-1 py-0.5 font-mono text-[7px] tracking-[0.1em] text-on-media/80">
                    01
                  </span>
                </div>

                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-ivory/85">
                      @{username}
                    </span>
                    <a
                      href={`https://letterboxd.com/${username}/`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-faint transition-colors hover:text-accent-bright"
                    >
                      Letterboxd ↗
                    </a>
                  </div>
                  {circleRank ? (
                    <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
                      {circleRank.label} · {circleRank.of} comparable diaries
                    </p>
                  ) : (
                    <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                      Public profile · public diary
                    </p>
                  )}
                </div>
              </div>

              <button
                onClick={() => setIsShareOpen(true)}
                className="btn-editorial btn-editorial-ghost h-10 w-fit px-4 text-[9px] tracking-[0.16em]"
              >
                Share sheet
                <span aria-hidden="true" className="text-accent">
                  ↗
                </span>
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-surface-base p-4 sm:p-5">
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                    {stat.label}
                  </span>
                  <p className="mt-2 font-sans text-[1.8rem] font-medium leading-none tracking-[-0.03em] text-ivory sm:text-3xl">
                    {stat.value}
                    {stat.suffix && (
                      <span className="ml-1 text-sm font-normal text-accent">
                        {stat.suffix}
                      </span>
                    )}
                  </p>
                  <p className="mt-2 truncate font-mono text-[8px] uppercase tracking-[0.1em] text-faint">
                    {stat.note}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: smoothEase, delay: 0.12 }}
            className="min-w-0 lg:col-span-4"
          >
            <div className="flex items-center justify-between border-b border-line pb-2 font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
              <span>Contact strip</span>
              <span>{String(strip.length).padStart(2, "0")} frames</span>
            </div>

            {strip.length > 0 ? (
              <div className="mt-3 grid grid-cols-4 gap-1.5">
                {strip.map((film, index) => (
                  <a
                    key={`${film.slug}-${index}`}
                    href={`https://letterboxd.com/film/${film.slug}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative aspect-[2/3] overflow-hidden border border-line bg-surface-subtle"
                    title={`${film.name}${film.year ? ` (${film.year})` : ""}`}
                  >
                    <PosterImage
                      src={film.posterUrl!}
                      alt={`${film.name} poster`}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 22vw, 130px"
                      className="object-cover grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                    />
                    <span className="absolute left-1 top-1 bg-ink/70 px-1 font-mono text-[7px] leading-4 text-on-media/80">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </a>
                ))}
              </div>
            ) : (
              <div className="mt-3 border border-dashed border-line p-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-faint">
                No public posters in this library yet.
              </div>
            )}

            <p className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-faint">
              A deterministic slice across the library, not the latest twelve.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: smoothEase, delay: 0.24 }}
          className="mt-12 grid gap-6 border-t border-line pt-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
              Verdict{verdict.source === "ai" ? " · AI" : ""}
            </p>
            <p className="mt-2 max-w-[13rem] font-mono text-[8px] uppercase leading-relaxed tracking-[0.1em] text-faint">
              {verdict.source === "ai"
                ? "Synthesized from your diary, ratings, and circle data."
                : "Template-generated from the counts below. No score, no persona."}
            </p>
          </div>

          <div className="lg:col-span-9">
            <p className="max-w-4xl font-display text-2xl italic font-light leading-snug text-ivory/90 sm:text-3xl">
              &ldquo;{verdict.headline}&rdquo;
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {verdict.basis.map((item) => (
                <span
                  key={item}
                  className="border border-line bg-surface-subtle px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-faint"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        displayName={displayName}
        username={username}
        verdict={verdict}
      />
    </>
  );
}
