"use client";

import { motion } from "framer-motion";
import { RSSEntry } from "@/lib/scraper";
import { PosterImage } from "./PosterImage";
import { SectionHeading } from "./SectionHeading";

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
      <section className="border border-line p-8 text-center sm:p-12">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
          11 / Diary
        </span>
        <h2 className="mt-4 font-sans text-3xl font-semibold uppercase tracking-[-0.03em] text-ivory">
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
    <section className="relative" aria-labelledby="diary-heading">
      <SectionHeading
        index="11"
        label="Diary"
        title={
          <span id="diary-heading">
            Recent diary &amp; reviews.
          </span>
        }
        meta={
          <a
            href={diaryUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-accent-bright"
          >
            Full diary on Letterboxd ↗
          </a>
        }
      />

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.7, ease: smoothEase }}
        className="mt-4 max-w-xl text-sm leading-relaxed text-muted"
      >
        The latest screenings and star verdicts from the public RSS window.
        Review text is shown only when the profile made it public.
      </motion.p>

      {/* Lead frame */}
      {leadEntry && (
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: smoothEase }}
          className="mt-7 border border-line p-5 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3 font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
            <span>Frame 01 / Latest logged screening</span>
            <span>{leadDate || "Recent"}</span>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
            <div className="relative aspect-[2/3] w-32 shrink-0 overflow-hidden border border-line bg-surface sm:w-40">
              <PosterImage
                src={leadEntry.posterUrl || FALLBACK_POSTER}
                alt={leadEntry.filmTitle || leadEntry.title}
                fill
                sizes="(max-width: 640px) 128px, 160px"
                className="object-cover"
              />
              <span className="absolute left-1.5 top-1.5 bg-ink/75 px-1.5 py-0.5 font-mono text-[7px] tracking-[0.1em] text-on-media/80">
                {leadEntry.filmYear ?? "—"}
              </span>
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.12em]">
                {leadStars && (
                  <span className="tracking-[0.2em] text-accent">{leadStars}</span>
                )}
                {leadEntry.rewatch && (
                  <span className="border border-line px-2.5 py-1 text-[8px] text-faint">
                    ↺ Rewatch
                  </span>
                )}
              </div>

              <h3 className="font-sans text-4xl font-semibold uppercase leading-[0.96] tracking-[-0.04em] text-ivory sm:text-5xl">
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
                <div className="border-l-2 border-accent/40 pl-4 sm:pl-5">
                  <p className="font-sans text-base font-light italic leading-relaxed text-ivory/80 sm:text-lg">
                    &ldquo;{leadEntry.reviewText}&rdquo;
                  </p>
                </div>
              )}

              <a
                href={leadEntry.link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-accent transition-colors hover:text-accent-bright"
              >
                Read review on Letterboxd ↗
              </a>
            </div>
          </div>
        </motion.article>
      )}

      {/* Remaining frames */}
      {remainingEntries.length > 0 && (
        <div className="mt-4 border-x border-b border-line">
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
                className="group flex items-start gap-4 border-b border-line p-3.5 transition-colors last:border-b-0 hover:bg-surface-subtle sm:items-center sm:gap-6 sm:p-4"
              >
                <div className="relative aspect-[2/3] w-14 shrink-0 overflow-hidden border border-line bg-surface sm:w-16">
                  <PosterImage
                    src={entry.posterUrl || FALLBACK_POSTER}
                    alt={entry.filmTitle || entry.title}
                    fill
                    sizes="64px"
                    className="object-cover grayscale-[0.25] transition-all duration-700 ease-out group-hover:scale-[1.05] group-hover:grayscale-0"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[9px] uppercase tracking-[0.12em] text-faint">
                    <span>Frame {String(index + 2).padStart(2, "0")}</span>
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

                  <h4 className="mt-1.5 truncate font-sans text-lg font-semibold uppercase leading-tight tracking-[-0.02em] text-ivory sm:text-xl">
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
