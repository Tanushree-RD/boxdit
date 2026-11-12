"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { RSSEntry } from "@/lib/scraper";

interface RecentActivityProps {
  entries: RSSEntry[];
  username?: string;
}

function renderStars(rating: number | null): string {
  if (rating === null || rating === undefined) return "";
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return "★".repeat(fullStars) + (hasHalf ? "½" : "");
}

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "";
  const parsed = new Date(dateStr);
  if (isNaN(parsed.getTime())) return dateStr;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsed);
}

const FALLBACK_POSTER =
  "https://s.ltrbxd.com/static/img/empty-poster-70-BSf-Pjrh.png";

const smoothEase = [0.16, 1, 0.3, 1] as const;

export function RecentActivity({ entries, username }: RecentActivityProps) {
  const latestFive = entries.slice(0, 5);

  const diaryUrl = username
    ? `https://letterboxd.com/${encodeURIComponent(username)}/films/diary/`
    : entries[0]?.link || "https://letterboxd.com";

  if (latestFive.length === 0) {
    return (
      <section className="surface-card rounded-[1.75rem] p-8 text-center sm:p-12">
        <span className="eyebrow eyebrow-dot eyebrow-accent">Exhibit 07 / Screening journal</span>
        <h2 className="mt-5 font-display text-3xl font-light text-ivory">
          Recent diary logs
        </h2>
        <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
          No public diary entries recorded for this account.
        </p>
      </section>
    );
  }

  const [leadEntry, ...remainingEntries] = latestFive;
  const leadStars = renderStars(leadEntry.rating);
  const leadDate = formatDate(leadEntry.watchedDate || leadEntry.pubDate);

  return (
    <section className="relative">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <span className="eyebrow eyebrow-dot eyebrow-accent">
          Exhibit 07 / Screening journal
        </span>
        <a
          href={diaryUrl}
          target="_blank"
          rel="noreferrer"
          className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint transition-colors hover:text-accent-bright"
        >
          Letterboxd diary index ↗
        </a>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: smoothEase }}
        className="mb-10 max-w-xl"
      >
        <h2 className="font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl">
          Recent diary &amp;{" "}
          <span className="text-gradient-warm italic">reviews.</span>
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          The latest screenings, star verdicts, and review dispatches from the
          public diary.
        </p>
      </motion.div>

      {/* Lead dispatch */}
      {leadEntry && (
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: smoothEase }}
          className="surface-card relative overflow-hidden rounded-[1.75rem] p-5 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full blur-[90px]"
            style={{
              background:
                "radial-gradient(circle, rgba(232,181,111,0.11) 0%, transparent 68%)",
            }}
          />
          <div className="relative mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3 font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
            <span>Lead dispatch · latest logged screening</span>
            <span>{leadDate || "Recent"}</span>
          </div>

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <div className="relative aspect-[2/3] w-32 shrink-0 overflow-hidden rounded-xl border border-line bg-surface sm:w-40">
              <Image
                src={leadEntry.posterUrl || FALLBACK_POSTER}
                alt={leadEntry.filmTitle || leadEntry.title}
                fill
                sizes="(max-width: 640px) 128px, 160px"
                className="object-cover"
                unoptimized
              />
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.12em]">
                {leadEntry.filmYear && (
                  <span className="text-faint">{leadEntry.filmYear}</span>
                )}
                {leadStars && (
                  <span className="tracking-[0.2em] text-accent">{leadStars}</span>
                )}
                {leadEntry.rewatch && (
                  <span className="rounded-full border border-line px-2.5 py-1 text-[8px] text-faint">
                    ↺ Rewatch
                  </span>
                )}
              </div>

              <h3 className="font-display text-4xl font-light italic leading-[1.02] tracking-tight text-ivory sm:text-5xl">
                <a
                  href={leadEntry.link}
                  target="_blank"
                  rel="noreferrer"
                  className="decoration-accent/30 underline-offset-4 transition-all hover:underline"
                >
                  {leadEntry.filmTitle || leadEntry.title}
                </a>
              </h3>

              {leadEntry.reviewText && (
                <div className="rounded-xl border border-line bg-white/[0.02] p-4 sm:p-5">
                  <p className="font-display text-lg font-light italic leading-relaxed text-ivory/80 sm:text-xl">
                    &ldquo;{leadEntry.reviewText}&rdquo;
                  </p>
                </div>
              )}

              <a
                href={leadEntry.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-accent/80 transition-colors hover:text-accent-bright"
              >
                Read review on Letterboxd ↗
              </a>
            </div>
          </div>
        </motion.article>
      )}

      {/* Remaining dispatches */}
      {remainingEntries.length > 0 && (
        <div className="mt-4 space-y-2.5">
          {remainingEntries.map((entry, index) => {
            const stars = renderStars(entry.rating);
            const formattedDate = formatDate(entry.watchedDate || entry.pubDate);

            return (
              <motion.article
                key={`${entry.link}-${index}`}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.6, delay: index * 0.05, ease: smoothEase }}
                className="group surface-card surface-card-hover flex items-start gap-4 rounded-2xl p-3.5 sm:items-center sm:gap-6 sm:p-4"
              >
                <div className="relative aspect-[2/3] w-14 shrink-0 overflow-hidden rounded-lg border border-line bg-surface sm:w-16">
                  <Image
                    src={entry.posterUrl || FALLBACK_POSTER}
                    alt={entry.filmTitle || entry.title}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                    unoptimized
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
                    <span>Dispatch {String(index + 2).padStart(2, "0")}</span>
                    <span className="h-2.5 w-px bg-line-strong" />
                    <span>{formattedDate || "—"}</span>
                    {entry.filmYear && (
                      <>
                        <span className="h-2.5 w-px bg-line-strong" />
                        <span>{entry.filmYear}</span>
                      </>
                    )}
                    {entry.rewatch && (
                      <span className="text-terracotta/80">↺</span>
                    )}
                  </div>

                  <h4 className="mt-1.5 truncate font-display text-xl font-light italic leading-tight text-ivory sm:text-2xl">
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noreferrer"
                      className="decoration-accent/30 underline-offset-4 transition-all hover:underline"
                    >
                      {entry.filmTitle || entry.title}
                    </a>
                  </h4>

                  {entry.reviewText && (
                    <p className="mt-1 line-clamp-1 max-w-xl text-xs leading-relaxed text-muted">
                      &ldquo;{entry.reviewText}&rdquo;
                    </p>
                  )}
                </div>

                {stars && (
                  <span className="shrink-0 font-mono text-[10px] tracking-[0.16em] text-accent/90">
                    {stars}
                  </span>
                )}
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
