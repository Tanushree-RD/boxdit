"use client";

import { motion } from "framer-motion";
import {
  ActorStatsResult,
  GenreStatsResult,
  RatingStatsResult,
  ReleaseYearStatsResult,
  RuntimeStatsResult,
} from "@/lib/analytics";
import { SectionHeading } from "./SectionHeading";

interface StatsSectionProps {
  totalMovies: number;
  ratings: RatingStatsResult;
  releaseYears: ReleaseYearStatsResult;
  runtimeStats: RuntimeStatsResult;
  genreStats?: GenreStatsResult;
  actorStats?: ActorStatsResult;
}

const smoothEase = [0.16, 1, 0.3, 1] as const;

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
    1
  );

  return (
    <div className="space-y-20 sm:space-y-24">
      {/* Scale & immersion */}
      <section aria-labelledby="scale-heading">
        <SectionHeading
          index="07"
          label="Evidence / scale"
          title={<span id="scale-heading">The weight of cinema.</span>}
          meta={`${runtimeStats.totalMoviesWithRuntime} films with runtime data`}
        />

        <div className="mt-6 grid gap-4 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="border border-line bg-surface-base p-6 sm:p-8 lg:col-span-5"
          >
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
              Titles catalogued
            </span>
            <p className="mt-3 font-sans text-6xl font-semibold leading-none tracking-[-0.05em] text-ivory sm:text-7xl">
              {totalMovies.toLocaleString()}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Total titles archived. {ratings.totalRated.toLocaleString()} rated
              diary entries power the curve above.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: smoothEase, delay: 0.08 }}
              className="border border-line p-6"
            >
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                Projection time
              </span>
              <p className="mt-3 font-sans text-5xl font-semibold leading-none tracking-[-0.05em] text-ivory sm:text-6xl">
                {approxHours !== null ? `~${approxHours.toLocaleString()}` : "—"}
                {approxHours !== null && (
                  <span className="ml-2 font-mono text-sm font-normal tracking-normal text-faint">
                    hrs
                  </span>
                )}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                {approxHours !== null
                  ? `Estimated from ${runtimeStats.totalMoviesWithRuntime} sampled films, using the sampled mean runtime.`
                  : "Not enough runtime data in the sampled films."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, ease: smoothEase, delay: 0.16 }}
              className="border border-line p-6"
            >
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                Average runtime
              </span>
              <p className="mt-3 font-sans text-5xl font-semibold leading-none tracking-[-0.05em] text-ivory sm:text-6xl">
                {runtimeStats.averageRuntimeMinutes !== null
                  ? runtimeStats.averageRuntimeMinutes
                  : "—"}
                {runtimeStats.averageRuntimeMinutes !== null && (
                  <span className="ml-2 font-mono text-sm font-normal tracking-normal text-faint">
                    min
                  </span>
                )}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Sampled from the enriched slice, not the full library. The
                sample size is printed on every Map claim.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Chronology & decades */}
      <section aria-labelledby="chronology-heading">
        <SectionHeading
          index="08"
          label="Evidence / chronology"
          title={<span id="chronology-heading">The era odyssey.</span>}
          meta="Release years across the full library"
        />

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="border border-line bg-surface-base p-6">
              <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-faint">
                Defining era
              </span>
              <p className="mt-2 font-sans text-5xl font-semibold leading-none tracking-[-0.05em] text-ivory sm:text-6xl">
                {releaseYears.favoriteDecade?.decade ?? "—"}
              </p>
              <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                {releaseYears.favoriteDecade
                  ? `${releaseYears.favoriteDecade.percentage}% of total viewing volume`
                  : "Not enough release-year data"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-px border border-line bg-line">
              <div className="bg-surface-base p-4">
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                  Mean year
                </span>
                <p className="mt-1 font-sans text-2xl font-semibold text-ivory">
                  {releaseYears.averageReleaseYear || "—"}
                </p>
              </div>
              <div className="bg-surface-base p-4">
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                  Peak year
                </span>
                <p className="mt-1 font-sans text-2xl font-semibold text-ivory">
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
                          2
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

      {/* Taste matrix */}
      <section aria-labelledby="taste-matrix-heading">
        <SectionHeading
          index="09"
          label="Evidence / taste matrix"
          title={<span id="taste-matrix-heading">Primary predilections.</span>}
          meta={`${genreStats?.genreCount ?? 0} genres represented`}
        />

        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                Apex predilection
              </span>
              <span className="font-sans text-lg font-semibold uppercase tracking-[-0.02em] text-accent-bright">
                {genreStats?.favoriteGenre ?? "—"}
              </span>
            </div>

            <div className="mt-2">
              {topGenres.map((genre, index) => (
                <div
                  key={genre.genre}
                  className="group flex items-center justify-between border-b border-line px-1 py-2.5 transition-colors hover:bg-surface-subtle"
                >
                  <span className="flex items-center gap-3 text-sm text-ivory/75 transition-colors group-hover:text-ivory">
                    <span className="font-mono text-[9px] text-accent/60">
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
                <p className="px-1 py-4 text-sm text-muted">
                  No genre data available for this profile.
                </p>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase, delay: 0.1 }}
          >
            <div className="flex items-baseline justify-between gap-3 border-b border-line pb-3">
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                Most frequent collaborator
              </span>
              <span className="font-sans text-lg font-semibold uppercase tracking-[-0.02em] text-accent-bright">
                {actorStats?.favoriteActor ?? "—"}
              </span>
            </div>

            <div className="mt-2">
              {topActors.map((actor, index) => (
                <div
                  key={actor.name}
                  className="group flex items-center justify-between border-b border-line px-1 py-2.5 transition-colors hover:bg-surface-subtle"
                >
                  <span className="flex items-center gap-3 text-sm text-ivory/75 transition-colors group-hover:text-ivory">
                    <span className="font-mono text-[9px] text-accent/60">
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
                <p className="px-1 py-4 text-sm text-muted">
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
