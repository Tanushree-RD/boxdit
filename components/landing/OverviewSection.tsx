"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { SAMPLE_PROFILE, getPoster } from "@/lib/landing/sample";
import { DepthFrame } from "./DepthFrame";

const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;
const signaturePoster = getPoster("under-the-skin");

export function OverviewSection() {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? false : { opacity: 0, y: 12 };
  const inView = { opacity: 1, y: 0 };

  return (
    <section
      id="overview"
      className="scroll-mt-12 border-t border-line py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-12 gap-x-6 gap-y-14 px-6 sm:px-10 lg:gap-x-8 lg:px-14">
        {/* Section Heading */}
        <motion.div
          initial={initial}
          whileInView={inView}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: SMOOTH_EASE }}
          className="col-span-12 lg:col-span-7"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint sm:text-xs">
            What the report reads
          </p>
          <h2 className="mt-5 font-display text-[clamp(3rem,6vw,5.5rem)] font-light leading-[0.9] tracking-[-0.03em] text-foreground">
            One scan, three lenses.
          </h2>
        </motion.div>

        <motion.div
          initial={initial}
          whileInView={inView}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.06, ease: SMOOTH_EASE }}
          className="col-span-12 flex items-end lg:col-span-5"
        >
          <p className="max-w-md text-base font-light leading-[1.65] text-muted sm:text-lg">
            Every claim is drawn directly from your public diary, star
            distribution, and the accounts you follow.
          </p>
        </motion.div>

        {/* Three Unified Editorial Cards */}
        <div className="col-span-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {/* 01 / The Mirror */}
          <motion.div
            initial={initial}
            whileInView={inView}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: 0.04, ease: SMOOTH_EASE }}
          >
            <DepthFrame maxTilt={2.5} hoverScale={1.01} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-[12px] border border-line bg-surface-base p-7 sm:p-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                    01 / The Mirror
                  </p>
                  <h3 className="mt-6 font-display text-4xl font-light leading-[1.02] tracking-[-0.02em] text-foreground">
                    Find your taste double.
                  </h3>
                  <p className="mt-4 text-sm font-light leading-[1.65] text-muted sm:text-[15px]">
                    Matches every film you and your following feed have both
                    rated to surface your closest twin and sharpest opposite.
                  </p>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                  <div className="flex min-h-18 items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
                        @{SAMPLE_PROFILE.username} × @
                        {SAMPLE_PROFILE.twin.username}
                      </p>
                      <p className="mt-1.5 text-sm font-light text-muted">
                        {SAMPLE_PROFILE.twin.sharedRatings} shared ratings
                      </p>
                    </div>
                    <p className="font-display text-4xl font-light leading-none text-foreground">
                      {SAMPLE_PROFILE.twin.alignment}%
                    </p>
                  </div>
                  <Link
                    href={`/report/${SAMPLE_PROFILE.username}`}
                    className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors duration-300 hover:text-accent"
                  >
                    Inspect specimen →
                  </Link>
                </div>
              </article>
            </DepthFrame>
          </motion.div>

          {/* 02 / The Map */}
          <motion.div
            initial={initial}
            whileInView={inView}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: 0.1, ease: SMOOTH_EASE }}
          >
            <DepthFrame maxTilt={2.5} hoverScale={1.01} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-[12px] border border-line bg-surface-base p-7 sm:p-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                    02 / The Map
                  </p>
                  <h3 className="mt-6 font-display text-4xl font-light leading-[1.02] tracking-[-0.02em] text-foreground">
                    Signature &amp; blind spots.
                  </h3>
                  <p className="mt-4 text-sm font-light leading-[1.65] text-muted sm:text-[15px]">
                    Pinpoints the film nearest the center of your taste and
                    highlights the decades, languages, or directors left unseen.
                  </p>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                  <div className="flex items-center gap-4">
                    <div className="relative aspect-[2/3] w-12 shrink-0 overflow-hidden rounded-[12px] border border-line">
                      <Image
                        src={signaturePoster.src}
                        alt={`${signaturePoster.title} poster`}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-normal text-foreground">
                        {signaturePoster.title} ({signaturePoster.year})
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                        Gap · {SAMPLE_PROFILE.blindSpot.name}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/report/${SAMPLE_PROFILE.username}`}
                    className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors duration-300 hover:text-accent"
                  >
                    Explore map →
                  </Link>
                </div>
              </article>
            </DepthFrame>
          </motion.div>

          {/* 03 / The Sheet */}
          <motion.div
            initial={initial}
            whileInView={inView}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.65, delay: 0.16, ease: SMOOTH_EASE }}
          >
            <DepthFrame maxTilt={2.5} hoverScale={1.01} className="h-full">
              <article className="flex h-full flex-col justify-between rounded-[12px] border border-line bg-surface-base p-7 sm:p-8">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-faint">
                    03 / The Sheet
                  </p>
                  <h3 className="mt-6 font-display text-4xl font-light leading-[1.02] tracking-[-0.02em] text-foreground">
                    One 9:16 portrait export.
                  </h3>
                  <p className="mt-4 text-sm font-light leading-[1.65] text-muted sm:text-[15px]">
                    Downloads a high-resolution summary combining your verdict,
                    taste twin, signature film, and key gap.
                  </p>
                </div>

                <div className="mt-8 border-t border-line pt-6">
                  <div className="flex items-center gap-4">
                    <div className="relative h-18 w-12 shrink-0 overflow-hidden rounded-[12px] border border-line">
                      <Image
                        src={SAMPLE_PROFILE.shareImage}
                        alt={`Share sheet preview for @${SAMPLE_PROFILE.username}`}
                        fill
                        sizes="48px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-normal text-foreground">
                        1080 × 1920 PNG
                      </p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                        Generated per scan
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/report/${SAMPLE_PROFILE.username}`}
                    className="mt-6 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-foreground transition-colors duration-300 hover:text-accent"
                  >
                    View live sheet →
                  </Link>
                </div>
              </article>
            </DepthFrame>
          </motion.div>
        </div>

        {/* Quiet Closing Action Row */}
        <motion.div
          initial={initial}
          whileInView={inView}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, ease: SMOOTH_EASE }}
          className="col-span-12 mt-6 flex flex-col items-start justify-between gap-6 border-t border-line pt-14 sm:flex-row sm:items-center"
        >
          <div>
            <p className="font-display text-3xl font-light text-foreground sm:text-4xl">
              Run your own contact sheet.
            </p>
            <p className="mt-2 text-sm font-light text-muted">
              Enter any public Letterboxd username above or inspect @{SAMPLE_PROFILE.username}.
            </p>
          </div>
          <a
            href="#launch"
            className="inline-flex h-11 shrink-0 items-center justify-center rounded-[12px] bg-accent px-6 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-ink transition-opacity duration-300 hover:opacity-90"
          >
            Enter username ↑
          </a>
        </motion.div>
      </div>
    </section>
  );
}
