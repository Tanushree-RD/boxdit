"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { CircleRank, Verdict } from "@/lib/insights/types";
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
  circleRank?: CircleRank | null;
}

const FALLBACK_AVATAR =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80";

const smoothEase = [0.16, 1, 0.3, 1] as const;

export function ProfileHero({
  displayName,
  username,
  avatar,
  verdict,
  totalMovies,
  avgRating,
  favoriteDecade,
  diaryEntries,
  circleRank,
}: ProfileHeroProps) {
  const [isShareOpen, setIsShareOpen] = useState(false);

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
        {/* Warm light behind the name */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, rgba(232,181,111,0.10) 0%, transparent 68%)",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="relative flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5"
        >
          <span className="eyebrow eyebrow-dot eyebrow-accent">
            Letterboxd / a filmographic portrait
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
            Boxdit archive · Nº 001
          </span>
        </motion.div>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: smoothEase, delay: 0.05 }}
          className="relative pt-12 sm:pt-16"
        >
          <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.3em] text-accent/80 sm:mb-7">
            The collected cinema of
          </p>
          <h1 className="max-w-full break-words text-balance font-display text-[clamp(3.6rem,11vw,9rem)] font-light leading-[0.84] tracking-[-0.05em] text-ivory">
            {displayName}
          </h1>
        </motion.div>

        {/* Identity row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: smoothEase, delay: 0.14 }}
          className="mt-10 flex flex-col gap-6 border-b border-line pb-8 sm:mt-12 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 rounded-full bg-gradient-to-br from-accent/50 via-terracotta/30 to-transparent p-[1.5px] sm:h-[4.5rem] sm:w-[4.5rem]">
              <div className="relative h-full w-full overflow-hidden rounded-full border border-[#0a0b0c] bg-surface">
                <Image
                  src={avatar || FALLBACK_AVATAR}
                  alt={`${displayName} avatar`}
                  fill
                  sizes="72px"
                  className="object-cover"
                  priority
                  unoptimized
                />
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-ivory/80">
                  @{username}
                </span>
                <span className="h-3 w-px bg-line-strong" />
                <a
                  href={`https://letterboxd.com/${username}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.12em] text-faint transition-colors hover:text-accent-bright"
                >
                  Letterboxd profile ↗
                </a>
              </div>
              <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                Member portrait · Compiled {new Date().getFullYear()}
              </p>
              {circleRank && (
                <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.16em] text-accent/80">
                  {circleRank.label} · {circleRank.of} comparable diaries
                </p>
              )}
            </div>
          </div>

          <button
            onClick={() => setIsShareOpen(true)}
            className="btn-editorial btn-editorial-ghost h-10 w-fit px-4 text-[9px] tracking-[0.16em]"
          >
            Share portrait
            <span aria-hidden="true" className="text-accent">
              ↗
            </span>
          </button>
        </motion.div>

        {/* Metric tiles */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: smoothEase, delay: 0.22 }}
          className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative overflow-hidden rounded-2xl border border-line bg-white/[0.02] p-4 transition-all duration-400 hover:border-line-strong hover:bg-white/[0.03] sm:p-5"
            >
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                {stat.label}
              </span>
              <p className="mt-2.5 font-display text-[2rem] font-light leading-none tracking-tight text-ivory sm:text-4xl">
                {stat.value}
                {stat.suffix && (
                  <span className="ml-1 text-sm font-light text-accent">
                    {stat.suffix}
                  </span>
                )}
              </p>
              <p className="mt-2 truncate font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
                {stat.note}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Verdict */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: smoothEase, delay: 0.3 }}
          className="mt-8 flex flex-col gap-5 rounded-2xl border border-line bg-white/[0.015] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="mt-1 font-display text-4xl italic leading-none text-accent/50"
            >
              &ldquo;
            </span>
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.22em] text-faint">
                Verdict
              </p>
              <p className="mt-1.5 max-w-2xl font-display text-xl italic font-light leading-snug text-ivory/85 sm:text-2xl">
                {verdict.headline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 lg:max-w-[18rem] lg:justify-end">
            {verdict.basis.map((item) => (
              <span
                key={item}
                className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.1em] text-faint"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </section>

      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        displayName={displayName}
        username={username}
        avatar={avatar}
        verdict={verdict}
        totalMovies={totalMovies}
        avgRating={avgRating}
        favoriteDecade={favoriteDecade}
        diaryEntries={diaryEntries}
      />
    </>
  );
}
