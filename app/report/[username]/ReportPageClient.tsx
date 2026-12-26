"use client";

import type { CSSProperties } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { LetterboxdProfile } from "@/lib/scraper";
import { ProfileAnalytics } from "@/lib/analytics";
import { CinematicBackground } from "@/components/CinematicBackground";
import { ProfileHero } from "@/components/ProfileHero";
import { TasteMirror } from "@/components/TasteMirror";
import { CircleCanon } from "@/components/CircleCanon";
import { SignatureFilm } from "@/components/SignatureFilm";
import { BlindSpotBoard } from "@/components/BlindSpotBoard";
import { RatingHistogram } from "@/components/RatingHistogram";
import { StatsSection } from "@/components/StatsSection";
import { InsightsSection } from "@/components/InsightsSection";
import { RecentActivity } from "@/components/RecentActivity";
import { ReportAskPanel } from "@/components/ReportAskPanel";
import { ThemeToggle } from "@/components/ThemeToggle";

interface ReportPageClientProps {
  profile: LetterboxdProfile;
  analytics: ProfileAnalytics;
  decodedUsername: string;
  aiEnabled?: boolean;
}

const sectionVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      delay: i * 0.06,
    },
  }),
};

export function ReportPageClient({
  profile,
  analytics,
  decodedUsername,
  aiEnabled = false,
}: ReportPageClientProps) {
  const profileUrl = `https://letterboxd.com/${encodeURIComponent(profile.username)}/`;
  const signatureFilm = analytics.signatureFilm ?? null;
  const blindSpots = analytics.blindSpots ?? [];
  const accent = analytics.accent;

  const accentStyle = accent
    ? ({
        "--report-accent-base": accent.base,
        "--report-accent-bright": accent.bright,
        "--report-accent-deep": accent.deep,
        "--report-accent-ink": accent.ink,
        "--report-accent-glow": accent.glow,
      } as CSSProperties)
    : undefined;

  return (
    <main
      style={accentStyle}
      className={`relative min-h-screen bg-transparent text-ivory selection:bg-accent/25 selection:text-ivory ${
        accent ? "report-accent-scope" : ""
      }`}
    >
      <CinematicBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-6 sm:px-8 sm:py-8">
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3 font-mono text-[9px] uppercase tracking-[0.18em] text-faint sm:mb-14"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 transition-colors hover:text-ivory"
          >
            <span className="flex h-6 w-6 items-center justify-center border border-line text-accent transition-transform duration-300 group-hover:-translate-x-0.5">
              ←
            </span>
            Boxdit
          </Link>

          <span className="hidden text-faint sm:inline">
            Contact sheet 001 · @{decodedUsername}
          </span>

          <div className="ml-auto flex items-center gap-2.5">
            <ThemeToggle />
            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-bright"
            >
              Source: Letterboxd ↗
            </a>
          </div>
        </motion.header>

        <div className="space-y-24 pb-24 sm:space-y-32 sm:pb-32">
          <motion.div
            variants={sectionVariants}
            custom={0}
            initial="hidden"
            animate="visible"
          >
            <ProfileHero
              displayName={profile.displayName}
              username={profile.username}
              avatar={profile.avatar}
              verdict={analytics.verdict}
              totalMovies={analytics.totalMoviesWatched}
              avgRating={analytics.ratings.averageRating}
              favoriteDecade={
                analytics.releaseYears.favoriteDecade?.decade ?? "Not enough data"
              }
              diaryEntries={profile.recentActivity.length}
              compiledAt={analytics.analyzedAt}
              circleRank={analytics.circle?.yourRank ?? null}
              films={profile.films}
            />
          </motion.div>

          {analytics.circle && (
            <>
              <motion.div
                variants={sectionVariants}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
              >
                <TasteMirror circle={analytics.circle} />
              </motion.div>

              <motion.div
                variants={sectionVariants}
                custom={2}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-60px" }}
              >
                <CircleCanon
                  canon={analytics.circle.canon}
                  scannedCount={analytics.circle.responded}
                />
              </motion.div>
            </>
          )}

          {signatureFilm && (
            <motion.div
              variants={sectionVariants}
              custom={3}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <SignatureFilm film={signatureFilm} />
            </motion.div>
          )}

          {blindSpots.length > 0 && (
            <motion.div
              variants={sectionVariants}
              custom={4}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <BlindSpotBoard spots={blindSpots} />
            </motion.div>
          )}

          <motion.div
            variants={sectionVariants}
            custom={5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <RatingHistogram ratings={analytics.ratings} />
          </motion.div>

          <motion.div
            variants={sectionVariants}
            custom={6}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <StatsSection
              totalMovies={analytics.totalMoviesWatched}
              ratings={analytics.ratings}
              releaseYears={analytics.releaseYears}
              runtimeStats={analytics.runtimeStats}
              genreStats={analytics.genreStats}
              actorStats={analytics.actorStats}
            />
          </motion.div>

          <motion.div
            variants={sectionVariants}
            custom={7}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <InsightsSection insights={analytics.insights} />
          </motion.div>

          <motion.div
            variants={sectionVariants}
            custom={8}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
          >
            <RecentActivity
              entries={profile.recentActivity}
              username={profile.username}
            />
          </motion.div>

          {aiEnabled && (
            <motion.div
              variants={sectionVariants}
              custom={9}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
            >
              <ReportAskPanel
                username={profile.username}
                signatureTitle={signatureFilm?.title}
                twinUsername={analytics.circle?.twin?.username}
                topBlindSpotLabel={blindSpots[0]?.label}
                aiModel={analytics.verdict.model}
              />
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative border-y border-line py-12 sm:py-16"
        >
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
                End of sheet / @{profile.username}
              </span>
              <h3 className="mt-4 max-w-2xl text-balance font-sans text-3xl font-semibold uppercase leading-[0.96] tracking-[-0.04em] text-ivory sm:text-5xl">
                The rest of the archive lives on Letterboxd.
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                The chronological diary, custom lists, review text and
                watchlist stay where they were made.
              </p>
            </div>
            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-editorial btn-editorial-primary h-11 w-fit px-6 text-[10px] tracking-[0.16em]"
            >
              <span>Open @{profile.username} ↗</span>
            </a>
          </div>
        </motion.div>

        <footer className="mt-10 border-t border-line py-8">
          <div className="flex flex-col gap-2 font-mono text-[8px] uppercase tracking-[0.18em] text-faint sm:flex-row sm:items-center sm:justify-between">
            <p>Boxdit · Data from Letterboxd</p>
            <p>Not affiliated with Letterboxd</p>
          </div>
        </footer>
      </div>
    </main>
  );
}
