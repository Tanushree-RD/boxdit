"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { RatingDistribution, RatingKey, RatingStatsResult } from "@/lib/analytics";

interface RatingHistogramProps {
  ratings: RatingStatsResult;
}

const RATING_KEYS: RatingKey[] = [
  "0.5",
  "1.0",
  "1.5",
  "2.0",
  "2.5",
  "3.0",
  "3.5",
  "4.0",
  "4.5",
  "5.0",
];

const RATING_LABELS: Record<RatingKey, string> = {
  "0.5": "½★",
  "1.0": "1★",
  "1.5": "1½★",
  "2.0": "2★",
  "2.5": "2½★",
  "3.0": "3★",
  "3.5": "3½★",
  "4.0": "4★",
  "4.5": "4½★",
  "5.0": "5★",
};

const smoothEase = [0.16, 1, 0.3, 1] as const;

export function RatingHistogram({ ratings }: RatingHistogramProps) {
  const [hoveredKey, setHoveredKey] = useState<RatingKey | null>(null);

  const distribution = ratings.distribution || ({} as RatingDistribution);
  const totalRated = ratings.totalRated || 0;

  let maxCount = 0;
  for (const key of RATING_KEYS) {
    const count = distribution[key] || 0;
    if (count > maxCount) maxCount = count;
  }
  const effectiveMax = maxCount > 0 ? maxCount : 1;

  let peakKey: RatingKey | null = null;
  let peakCount = 0;
  for (const key of RATING_KEYS) {
    if ((distribution[key] || 0) > peakCount) {
      peakCount = distribution[key] || 0;
      peakKey = key;
    }
  }

  const avg = ratings.averageRating;
  const critiqueArchetype =
    avg === null
      ? "Uncharted"
      : avg >= 3.8
        ? "Generous Celebrator"
        : avg >= 3.3
          ? "Balanced Connoisseur"
          : avg >= 2.8
            ? "Exacting Skeptic"
            : "Severe Realist";

  return (
    <section className="relative">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <span className="eyebrow eyebrow-dot eyebrow-accent">
          Exhibit 01 / Critical spectrum
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
          {totalRated.toLocaleString()} rated diary entries
        </span>
      </div>

      <div className="surface-card rounded-[1.75rem] p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: commentary */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase }}
            className="space-y-7 lg:col-span-5"
          >
            <div>
              <h2 className="font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl">
                The critical{" "}
                <span className="text-gradient-warm italic">curve.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                A frequency map of your public diary. Are you a celebratory
                four-star romantic, or a half-star ascetic? The shape of the
                curve gives you away.
              </p>
            </div>

            <div className="rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/[0.09] via-transparent to-transparent p-5">
              <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-faint">
                Diagnosed skew
              </span>
              <p className="mt-1.5 font-display text-2xl italic font-light text-ivory">
                &ldquo;{critiqueArchetype}&rdquo;
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-line bg-white/[0.02] p-4">
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                  Mean score
                </span>
                <p className="mt-1.5 font-display text-3xl font-light leading-none text-ivory">
                  {avg ? avg.toFixed(2) : "—"}
                  <span className="ml-1 text-sm text-accent">★</span>
                </p>
              </div>
              <div className="rounded-xl border border-line bg-white/[0.02] p-4">
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                  Peak mode
                </span>
                <p className="mt-1.5 font-display text-3xl font-light leading-none text-ivory">
                  {peakKey ? (
                    <>
                      {peakKey}
                      <span className="ml-1 text-sm text-accent">★</span>
                    </>
                  ) : (
                    <span className="text-muted">—</span>
                  )}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: histogram */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: smoothEase, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 flex items-center justify-between border-b border-line pb-3 font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
              <span>Frequency / 10 bins</span>
              <span className="text-accent/70">High water · {peakCount} films</span>
            </div>

            <div className="relative flex h-64 items-end justify-between gap-1.5 px-1 sm:h-72 sm:gap-3">
              {/* faint horizontal guides */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                {[25, 50, 75, 100].map((top) => (
                  <span
                    key={top}
                    className="absolute inset-x-0 border-t border-dashed border-white/[0.04]"
                    style={{ top: `${100 - top}%` }}
                  />
                ))}
              </div>

              {RATING_KEYS.map((key, index) => {
                const count = distribution[key] || 0;
                const heightPercent =
                  totalRated > 0 ? Math.max((count / effectiveMax) * 100, 3) : 3;
                const isPeak = key === peakKey && count > 0;
                const isHovered = hoveredKey === key;
                const percentage =
                  totalRated > 0 ? ((count / totalRated) * 100).toFixed(1) : "0";

                return (
                  <div
                    key={key}
                    onMouseEnter={() => setHoveredKey(key)}
                    onMouseLeave={() => setHoveredKey(null)}
                    className="group relative z-10 flex h-full flex-1 cursor-pointer flex-col items-center justify-end"
                  >
                    {/* Tooltip */}
                    <div
                      className={`pointer-events-none absolute -top-11 z-20 rounded-lg border border-line bg-[#0b0c0e] px-2.5 py-1.5 shadow-xl transition-all duration-200 ease-out ${
                        isHovered
                          ? "translate-y-0 scale-100 opacity-100"
                          : "translate-y-1 scale-95 opacity-0"
                      }`}
                    >
                      <span className="whitespace-nowrap font-mono text-[9px] text-ivory">
                        {RATING_LABELS[key]} · {count} ({percentage}%)
                      </span>
                    </div>

                    <span
                      className={`mb-2 font-mono text-[9px] tabular-nums transition-colors duration-200 ${
                        isPeak || isHovered
                          ? "text-ivory"
                          : "text-faint group-hover:text-muted"
                      }`}
                    >
                      {count > 0 ? count : ""}
                    </span>

                    <div className="relative flex h-44 w-full items-end overflow-hidden rounded-t-md bg-white/[0.02] sm:h-52">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${heightPercent}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: 0.18 + index * 0.035,
                          ease: smoothEase,
                        }}
                        className={`w-full transition-colors duration-300 ${
                          isPeak
                            ? "chart-bar-active"
                            : isHovered
                              ? "chart-bar opacity-100"
                              : "chart-bar opacity-55 group-hover:opacity-80"
                        }`}
                      />
                    </div>

                    <span
                      className={`mt-2.5 font-mono text-[9px] tracking-tight transition-colors duration-200 sm:text-[10px] ${
                        isPeak
                          ? "font-medium text-accent"
                          : isHovered
                            ? "text-ivory"
                            : "text-faint group-hover:text-muted"
                      }`}
                    >
                      {RATING_LABELS[key]}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4 font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
              <span>Austere · ½★</span>
              <span>Adoring · 5★</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
