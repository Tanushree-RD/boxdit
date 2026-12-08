"use client";

import { motion } from "framer-motion";
import { InsightCardData } from "@/lib/analytics";
import { PosterImage } from "./PosterImage";
import { SectionHeading } from "./SectionHeading";

interface InsightsSectionProps {
  insights: InsightCardData[];
}

const smoothEase = [0.16, 1, 0.3, 1] as const;

export function InsightsSection({ insights }: InsightsSectionProps) {
  if (!insights || insights.length === 0) return null;

  return (
    <section className="relative" aria-labelledby="curiosities-heading">
      <SectionHeading
        index="10"
        label="Curiosities"
        title={
          <span id="curiosities-heading">
            Computed curiosities.
          </span>
        }
        meta={`${insights.length} computed cards`}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: smoothEase }}
        className="mt-4 max-w-xl"
      >
        <p className="text-sm leading-relaxed text-muted">
          Curious polarities, outlying obsessions, and definitive milestones
          hiding inside your viewing history. Every card is computed from the
          scraped ledger.
        </p>
      </motion.div>

      <div className="mt-7 grid grid-cols-1 gap-4 lg:grid-cols-12">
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
              className={`group flex h-full flex-col border border-line bg-surface-base/60 p-5 transition-colors hover:border-line-strong sm:p-7 ${colSpan}`}
            >
              <div className="mb-5 flex items-center justify-between gap-3 border-b border-line pb-3 font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                <span className="truncate">
                  Frame {String(index + 1).padStart(2, "0")} · {item.title}
                </span>
                <span className="shrink-0 text-accent">
                  Computed
                </span>
              </div>

              {isLargeFeature ? (
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-7">
                  {item.posterUrl && (
                    <div className="relative aspect-[2/3] w-28 shrink-0 overflow-hidden border border-line bg-surface sm:w-32">
                      <PosterImage
                        src={item.posterUrl}
                        alt={item.value}
                        fill
                        sizes="(max-width: 640px) 112px, 128px"
                        className="object-cover grayscale-[0.25] transition-all duration-700 ease-out group-hover:grayscale-0"
                      />
                    </div>
                  )}

                  <div className="min-w-0 flex-1 space-y-3">
                    <h3 className="font-sans text-2xl font-semibold uppercase leading-[0.98] tracking-[-0.03em] text-ivory sm:text-3xl">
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
                    <div className="relative aspect-[2/3] w-24 overflow-hidden border border-line bg-surface sm:w-28">
                      <PosterImage
                        src={item.posterUrl}
                        alt={item.value}
                        fill
                        sizes="112px"
                        className="object-cover grayscale-[0.25] transition-all duration-700 ease-out group-hover:grayscale-0"
                      />
                    </div>
                  )}

                  <h3 className="font-sans text-xl font-semibold uppercase leading-[1.02] tracking-[-0.02em] text-ivory sm:text-2xl">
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
