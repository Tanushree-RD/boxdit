"use client";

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

interface ReportPageClientProps {
  profile: LetterboxdProfile;
  analytics: ProfileAnalytics;
  decodedUsername: string;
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
}: ReportPageClientProps) {
  const profileUrl = `https://letterboxd.com/${encodeURIComponent(profile.username)}/`;
  const signatureFilm = analytics.signatureFilm ?? null;
  const blindSpots = analytics.blindSpots ?? [];

  return (
    <main className="relative min-h-screen bg-transparent text-ivory selection:bg-accent/25 selection:text-ivory">
      <CinematicBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-6 sm:px-8 sm:py-8">
        {/* Masthead */}
        <motion.header
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-[#0a0b0d]/70 px-4 py-3 backdrop-blur-xl sm:mb-16 sm:px-5"
        >
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ivory"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-accent/25 bg-accent/[0.07] font-display text-sm italic text-accent-bright transition-transform duration-300 group-hover:-translate-x-0.5">
              ←
            </span>
            Boxdit index
          </Link>

          <div className="hidden items-center gap-3 font-mono text-[8px] uppercase tracking-[0.2em] text-faint sm:flex">
            <span className="h-1 w-1 rounded-full bg-accent" />
            Dossier archive
            <span className="h-3 w-px bg-line-strong" />
            @{decodedUsername}
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-faint transition-colors hover:border-accent/30 hover:text-accent-bright"
          >
            <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-sage" />
            Live on Letterboxd ↗
          </a>
        </motion.header>

        {/* Content flow */}
        <div className="space-y-20 pb-24 sm:space-y-28 sm:pb-32">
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
              circleRank={analytics.circle?.yourRank ?? null}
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
        </div>

        {/* Outro */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-10 sm:py-16"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full blur-[100px]"
            style={{
              background:
                "radial-gradient(circle, rgba(232,181,111,0.18) 0%, transparent 68%)",
            }}
          />
          <div className="dot-grid pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_50%_0%,black,transparent_70%)]" />

          <div className="relative">
            <span className="eyebrow eyebrow-dot eyebrow-accent justify-center">
              Primary archive
            </span>
            <h3 className="mx-auto mt-5 max-w-2xl text-balance font-display text-3xl font-light leading-[1.02] tracking-tight text-ivory sm:text-5xl">
              Keep exploring{" "}
              <span className="text-gradient-warm italic">@{profile.username}.</span>
            </h3>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted">
              The complete chronological diary, custom lists, review dispatches,
              and watchlist live on Letterboxd.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href={profileUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-editorial btn-editorial-primary h-11 px-7 text-[10px] tracking-[0.2em]"
              >
                <span>Open @{profile.username} on Letterboxd</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Colophon */}
        <footer className="mt-10 border-t border-line py-10 text-center">
          <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
            Dossier compiled by Boxdit · Data sourced from Letterboxd
          </p>
          <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.2em] text-faint/70">
            Not affiliated with Letterboxd
          </p>
        </footer>
      </div>
    </main>
  );
}
