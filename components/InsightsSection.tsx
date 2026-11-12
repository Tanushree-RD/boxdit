"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { InsightCardData } from "@/lib/analytics";

interface InsightsSectionProps {
  insights: InsightCardData[];
}

const FALLBACK_POSTER =
  "https://s.ltrbxd.com/static/img/empty-poster-70-BSf-Pjrh.png";

const smoothEase = [0.16, 1, 0.3, 1] as const;

export function InsightsSection({ insights }: InsightsSectionProps) {
  if (!insights || insights.length === 0) return null;

  return (
    <section className="relative">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <span className="eyebrow eyebrow-dot eyebrow-accent">
          Exhibit 06 / Curatorial superlatives
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
          Dispatches 01—{String(insights.length).padStart(2, "0")}
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: smoothEase }}
        className="mb-10 max-w-xl"
      >
        <h2 className="font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl">
          Editorial{" "}
          <span className="text-gradient-warm italic">superlatives.</span>
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Curious polarities, outlying obsessions, and definitive milestones
          hiding inside your viewing history.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
        {insights.map((item, index) => {
          let colSpan = "lg:col-span-6";
          if (insights.length === 4) {
            if (index === 0) colSpan = "lg:col-span-7";
            else if (index === 1) colSpan = "lg:col-span-5";
            else if (index === 2) colSpan = "lg:col-span-5";
            else colSpan = "lg:col-span-7";
          } else if (insights.length === 3) {
            if (index === 0) colSpan = "lg:col-span-7";
            else if (index === 1) colSpan = "lg:col-span-5";
            else colSpan = "lg:col-span-12";
          } else if (insights.length === 2) {
            colSpan = "lg:col-span-6";
          }

          const isLargeFeature =
            (insights.length === 4 && (index === 0 || index === 3)) ||
            (insights.length === 3 && (index === 0 || index === 2));

          return (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: index * 0.06, ease: smoothEase }}
              className={`surface-card surface-card-hover spotlight group p-5 sm:p-7 ${colSpan}`}
            >
              {/* Dispatch meta */}
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-line pb-3 font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                <span className="truncate">
                  Dispatch {String(index + 1).padStart(2, "0")} · {item.title}
                </span>
                <span className="flex shrink-0 items-center gap-1.5 text-sage">
                  <span className="h-1 w-1 rounded-full bg-sage" />
                  Verified
                </span>
              </div>

              {isLargeFeature ? (
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-7">
                  {item.posterUrl && (
                    <div className="relative aspect-[2/3] w-28 shrink-0 overflow-hidden rounded-xl border border-line bg-surface sm:w-32">
                      <Image
                        src={item.posterUrl || FALLBACK_POSTER}
                        alt={item.value}
                        fill
                        sizes="(max-width: 640px) 112px, 128px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        unoptimized
                      />
                    </div>
                  )}

                  <div className="min-w-0 flex-1 space-y-3">
                    <h3 className="font-display text-3xl font-light italic leading-[1.05] tracking-tight text-ivory sm:text-4xl">
                      {item.link ? (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noreferrer"
                          className="decoration-accent/30 underline-offset-4 transition-all hover:underline"
                        >
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.subtitle}
                    </p>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 pt-1 font-mono text-[8px] uppercase tracking-[0.18em] text-accent/80 transition-colors hover:text-accent-bright"
                      >
                        View on Letterboxd ↗
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {item.posterUrl && (
                    <div className="relative aspect-[2/3] w-24 overflow-hidden rounded-xl border border-line bg-surface sm:w-28">
                      <Image
                        src={item.posterUrl || FALLBACK_POSTER}
                        alt={item.value}
                        fill
                        sizes="112px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                        unoptimized
                      />
                    </div>
                  )}

                  <h3 className="font-display text-2xl font-light italic leading-[1.08] tracking-tight text-ivory sm:text-3xl">
                    {item.link ? (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="decoration-accent/30 underline-offset-4 transition-all hover:underline"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </h3>

                  <p className="max-w-md text-sm leading-relaxed text-muted">
                    {item.subtitle}
                  </p>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-accent/80 transition-colors hover:text-accent-bright"
                    >
                      View on Letterboxd ↗
                    </a>
                  )}
                </div>
              )}
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
