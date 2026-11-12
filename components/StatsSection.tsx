"use client";

import { motion } from "framer-motion";
import {
  ActorStatsResult,
  FilmNerdScore,
  GenreStatsResult,
  RatingStatsResult,
  ReleaseYearStatsResult,
} from "@/lib/analytics";

interface StatsSectionProps {
  totalMovies: number;
  ratings: RatingStatsResult;
  releaseYears: ReleaseYearStatsResult;
  nerdScore: FilmNerdScore;
  genreStats?: GenreStatsResult;
  actorStats?: ActorStatsResult;
}

const smoothEase = [0.16, 1, 0.3, 1] as const;

function ExhibitHeader({
  index,
  label,
  meta,
}: {
  index: string;
  label: string;
  meta: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, ease: smoothEase }}
      className="mb-10 flex flex-wrap items-baseline justify-between gap-3 border-b border-line pb-4 font-mono text-[9px] uppercase tracking-[0.22em] text-faint"
    >
      <span className="inline-flex items-center gap-2">
        <span className="h-1 w-1 rounded-full bg-accent" />
        Exhibit {index} / {label}
      </span>
      <span className="text-faint/80">{meta}</span>
    </motion.div>
  );
}

function Ring({ score }: { score: number }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - Math.min(Math.max(score, 0), 100) / 100);

  return (
    <div className="relative h-36 w-36 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <defs>
          <linearGradient id="index-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f7d7a6" />
            <stop offset="100%" stopColor="#d98d6a" />
          </linearGradient>
        </defs>
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="rgba(246,241,231,0.06)"
          strokeWidth="5"
        />
        <motion.circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="url(#index-ring)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: smoothEase, delay: 0.2 }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-display text-4xl font-light leading-none text-ivory">
          {score}
        </span>
        <span className="mt-1 font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
          out of 100
        </span>
      </div>
    </div>
  );
}

export function StatsSection({
  totalMovies,
  ratings,
  releaseYears,
  nerdScore,
  genreStats,
  actorStats,
}: StatsSectionProps) {
  const approxHours = Math.round((totalMovies * 105) / 60);
  const topGenres = genreStats?.breakdown?.slice(0, 5) || [];
  const topActors = actorStats?.topActors?.slice(0, 5) || [];
  const decades = releaseYears.decadeBreakdown?.slice(0, 6) || [];
  const maxDecadePercentage = Math.max(
    ...decades.map((decade) => decade.percentage),
    1,
  );

  return (
    <div className="space-y-6">
      {/* ── I. Scale & immersion ─────────────────────────────── */}
      <section className="surface-card rounded-[1.75rem] p-5 sm:p-8 lg:p-10">
        <ExhibitHeader index="02" label="Scale & immersion" meta="Ledger · continuous" />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="lg:col-span-4"
          >
            <h2 className="font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl">
              The weight of{" "}
              <span className="text-gradient-warm italic">cinema.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              An accounting of hours given to the silver screen — the physical
              devotion behind the ratings.
            </p>
            <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
              <span className="h-1 w-1 rounded-full bg-accent" />
              ~105 min average runtime
            </span>
          </motion.div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: smoothEase, delay: 0.08 }}
              className="rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6"
            >
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                Titles catalogued
              </span>
              <p className="text-gradient-warm mt-2 font-display text-6xl font-light leading-none tracking-tight sm:text-7xl">
                {totalMovies.toLocaleString()}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Total titles archived, including{" "}
                {ratings.totalRated.toLocaleString()} carrying a star rating.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: smoothEase, delay: 0.16 }}
              className="rounded-2xl border border-line bg-white/[0.02] p-5 sm:p-6"
            >
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                Projection time
              </span>
              <p className="text-gradient-warm mt-2 font-display text-6xl font-light leading-none tracking-tight sm:text-7xl">
                ~{approxHours.toLocaleString()}
                <span className="ml-2 font-sans text-base font-normal tracking-normal text-faint">
                  hrs
                </span>
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Equal to {(approxHours / 24).toFixed(1)} consecutive days and
                nights inside projected stories.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── II. Chronology & decades ─────────────────────────── */}
      <section className="surface-card rounded-[1.75rem] p-5 sm:p-8 lg:p-10">
        <ExhibitHeader index="03" label="Chronology & decades" meta="Horizon · 1920s—present" />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="space-y-7 lg:col-span-5"
          >
            <div>
              <h2 className="font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl">
                The era{" "}
                <span className="text-gradient-warm italic">odyssey.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                A historical trace of release dates across your viewing life,
                and the era that keeps calling you back.
              </p>
            </div>

            <div className="rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/[0.09] via-transparent to-transparent p-5">
              <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-faint">
                Defining era
              </span>
              <p className="mt-1 font-display text-5xl font-light leading-none text-ivory sm:text-6xl">
                {releaseYears.favoriteDecade?.decade || "2020s"}
              </p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-accent/80">
                {releaseYears.favoriteDecade?.percentage || 0}% of total viewing
                volume
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-line bg-white/[0.02] p-4">
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                  Mean year
                </span>
                <p className="mt-1 font-display text-2xl font-light text-ivory">
                  {releaseYears.averageReleaseYear || "—"}
                </p>
              </div>
              <div className="rounded-xl border border-line bg-white/[0.02] p-4">
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                  Peak year
                </span>
                <p className="mt-1 font-display text-2xl font-light text-ivory">
                  {releaseYears.mostWatchedYear?.year || "—"}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase, delay: 0.1 }}
            className="space-y-4 lg:col-span-7"
          >
            <div className="flex items-center justify-between border-b border-line pb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
              <span>Decade</span>
              <span>Volume / proportion</span>
            </div>

            {decades.length > 0 ? (
              decades.map((decade, index) => (
                <div key={decade.decade} className="group">
                  <div className="mb-2 flex items-baseline justify-between font-mono text-xs">
                    <span className="text-sm text-ivory transition-colors group-hover:text-accent-bright">
                      {decade.decade}
                    </span>
                    <span className="text-[10px] text-faint">
                      {decade.count} {decade.count === 1 ? "film" : "films"} ·{" "}
                      {decade.percentage}%
                    </span>
                  </div>
                  <div className="progress-track">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{
                        width: `${Math.max(
                          (decade.percentage / maxDecadePercentage) * 100,
                          2,
                        )}%`,
                      }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.8,
                        delay: 0.12 + index * 0.05,
                        ease: smoothEase,
                      }}
                      className="progress-fill"
                    />
                  </div>
                </div>
              ))
            ) : (
              <p className="py-6 text-sm text-muted">
                Not enough release-date data to map the decades.
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* ── III. Taste matrix ────────────────────────────────── */}
      <section className="surface-card rounded-[1.75rem] p-5 sm:p-8 lg:p-10">
        <ExhibitHeader index="04" label="Taste matrix & ensemble" meta="Index · thematic" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          {/* Genres */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
          >
            <span className="eyebrow">Thematic matrix</span>
            <h3 className="mt-3 font-display text-3xl font-light tracking-tight text-ivory sm:text-4xl">
              Primary predilections
            </h3>
            <p className="mt-2 text-sm text-muted">
              The genres that quietly shape your queue.
            </p>

            <div className="mt-6 flex items-baseline justify-between gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3.5">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                Apex predilection
              </span>
              <span className="font-display text-lg italic font-light text-accent-bright">
                &ldquo;{genreStats?.favoriteGenre || "Cinema"}&rdquo;
              </span>
            </div>

            <div className="mt-4 space-y-1.5">
              {topGenres.map((genre, index) => (
                <div
                  key={genre.genre}
                  className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 transition-all duration-300 hover:border-line hover:bg-white/[0.025]"
                >
                  <span className="flex items-center gap-3 text-sm text-ivory/75 transition-colors group-hover:text-ivory">
                    <span className="font-mono text-[9px] text-accent/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {genre.genre}
                  </span>
                  <span className="font-mono text-[10px] text-faint">
                    {genre.count} films · {genre.percentage}%
                  </span>
                </div>
              ))}
              {topGenres.length === 0 && (
                <p className="px-3 py-4 text-sm text-muted">
                  No genre data available for this profile.
                </p>
              )}
            </div>
          </motion.div>

          {/* Actors */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase, delay: 0.1 }}
          >
            <span className="eyebrow">Dramatis personae</span>
            <h3 className="mt-3 font-display text-3xl font-light tracking-tight text-ivory sm:text-4xl">
              Screen presence
            </h3>
            <p className="mt-2 text-sm text-muted">
              The faces that keep returning to your screen.
            </p>

            <div className="mt-6 flex items-baseline justify-between gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-3.5">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                Most frequent collaborator
              </span>
              <span className="font-display text-lg italic font-light text-accent-bright">
                &ldquo;{actorStats?.favoriteActor || "Ensemble Cast"}&rdquo;
              </span>
            </div>

            <div className="mt-4 space-y-1.5">
              {topActors.map((actor, index) => (
                <div
                  key={actor.name}
                  className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2.5 transition-all duration-300 hover:border-line hover:bg-white/[0.025]"
                >
                  <span className="flex items-center gap-3 text-sm text-ivory/75 transition-colors group-hover:text-ivory">
                    <span className="font-mono text-[9px] text-accent/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {actor.name}
                  </span>
                  <span className="font-mono text-[10px] text-faint">
                    {actor.count}{" "}
                    {actor.count === 1 ? "appearance" : "appearances"}
                  </span>
                </div>
              ))}
              {topActors.length === 0 && (
                <p className="px-3 py-4 text-sm text-muted">
                  No cast data available for this profile.
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── IV. Cinephile index ──────────────────────────────── */}
      <section className="surface-card relative overflow-hidden rounded-[1.75rem] p-5 sm:p-8 lg:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-[90px]"
          style={{
            background:
              "radial-gradient(circle, rgba(232,181,111,0.13) 0%, transparent 68%)",
          }}
        />
        <ExhibitHeader index="05" label="Curatorial appraisal" meta="Cohort · top decile" />

        <div className="relative grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="lg:col-span-5"
          >
            <span className="eyebrow">Composite quotient</span>
            <h2 className="mt-3 font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl">
              The cinephile{" "}
              <span className="text-gradient-warm italic">index.</span>
            </h2>

            <div className="mt-7 flex items-center gap-6">
              <Ring score={nerdScore.score} />
              <div className="min-w-0">
                <p className="font-display text-2xl italic font-light leading-tight text-ivory">
                  &ldquo;{nerdScore.label}&rdquo;
                </p>
                <p className="mt-2 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-faint">
                  {nerdScore.percentile || "Top 2%"} of global Letterboxd users
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <p className="max-w-xl text-sm leading-relaxed text-muted">
              A composite measure of cataloguing commitment, era diversity,
              rating discipline, and arthouse instinct — not how many films you
              have seen, but how deliberately you have seen them.
            </p>

            <div className="mt-6 space-y-2">
              {[
                ["Library volume", `${totalMovies.toLocaleString()} films recorded`],
                ["Chronological span", `${decades.length} decades represented`],
                ["Critical discipline", `${ratings.totalRated.toLocaleString()} graded reviews`],
                ["Rating temperament", ratings.averageRating ? `${ratings.averageRating.toFixed(2)} ★ mean` : "Not enough data"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 rounded-xl border border-line bg-white/[0.02] px-4 py-3 transition-colors duration-300 hover:border-line-strong hover:bg-white/[0.03]"
                >
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                    {label}
                  </span>
                  <span className="text-right font-mono text-[10px] text-ivory/80">
                    {value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
