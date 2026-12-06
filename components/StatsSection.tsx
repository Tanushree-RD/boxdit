"use client";

import { motion } from "framer-motion";
import {
  ActorStatsResult,
  GenreStatsResult,
  RatingStatsResult,
  ReleaseYearStatsResult,
  RuntimeStatsResult,
} from "@/lib/analytics";

interface StatsSectionProps {
  totalMovies: number;
  ratings: RatingStatsResult;
  releaseYears: ReleaseYearStatsResult;
  runtimeStats: RuntimeStatsResult;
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

export function StatsSection({
  totalMovies,
  ratings,
  releaseYears,
  runtimeStats,
  genreStats,
  actorStats,
}: StatsSectionProps) {
  const approxHours =
    runtimeStats.averageRuntimeMinutes !== null
      ? Math.round((totalMovies * runtimeStats.averageRuntimeMinutes) / 60)
      : null;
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
            {runtimeStats.averageRuntimeMinutes !== null && (
              <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                <span className="h-1 w-1 rounded-full bg-accent" />
                {runtimeStats.averageRuntimeMinutes} min average runtime
              </span>
            )}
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
                Total titles archived.{" "}
                {ratings.totalRated.toLocaleString()} rated diary entries power
                the curve above.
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
                {approxHours !== null ? `~${approxHours.toLocaleString()}` : "—"}
                {approxHours !== null && (
                  <span className="ml-2 font-sans text-base font-normal tracking-normal text-faint">
                    hrs
                  </span>
                )}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {approxHours !== null
                  ? `Estimated from ${runtimeStats.totalMoviesWithRuntime} sampled films — equal to ${(approxHours / 24).toFixed(1)} consecutive days inside projected stories.`
                  : "Not enough runtime data in the sampled films."}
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

    </div>
  );
}
