"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { UsernameForm } from "./UsernameForm";

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      delay: i * 0.08,
    },
  }),
};

const FADE_LEFT = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      delay: i * 0.08,
    },
  }),
};

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:pt-44">
      {/* Section header */}
      <div className="border-b border-line pb-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
          Boxdit / The Mirror & The Map
        </span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        {/* Left column: welcome + form */}
        <div className="relative min-w-0">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-accent-bright">
              <span className="flex h-1.5 w-1.5 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Taste is social
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
              {new Date().getFullYear()}
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-xl text-balance font-sans text-[clamp(3rem,8vw,6rem)] font-light leading-[0.9] tracking-[-0.035em] text-ivory"
          >
            Enter your
            <span className="italic">Letterboxd</span>
            <br />
            <span className="text-accent">username</span>
            below.
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-5 max-w-lg text-sm leading-relaxed text-muted sm:text-base"
          >
            We read your public profile and turn it into a designed contact sheet:
            The Mirror (your closest taste twin), The Map (your signature film &
            blind spots), and a 9:16 share image you can download and post.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-8"
          >
            <UsernameForm />
          </motion.div>
        </div>

        {/* Right column: cover preview */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -0.6 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full min-w-0 max-w-[34rem] lg:max-w-none"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-x-8 bottom-[-2rem] h-12 rounded-[2rem] bg-[#0b0b0d]"
          />

          <div className="relative rounded-[1.75rem] border border-line bg-[#0a0b0c] p-3 sm:p-5">
            {/* Cover masthead */}
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-surface">
                  <span className="font-sans text-xl font-medium text-accent">
                    ?
                  </span>
                </div>
                <div>
                  <p className="font-sans text-xl font-light leading-none text-ivory">
                    Your dossier
                  </p>
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                    @username · Letterboxd
                  </p>
                </div>
              </div>

              <div className="text-right">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                  Sheet 001
                </span>
              </div>
            </div>

            {/* Cover poster placeholders */}
            <div className="relative rounded-[1.5rem] border border-line bg-[#060607] p-5 sm:p-6 overflow-hidden">
              <div className="aspect-[4/5] bg-surface rounded-tl-md rounded-tr-md"></div>
              <div className="aspect-[4/5] bg-surface rounded-bl rounded-br-md"></div>
              <div className="aspect-[4/5] bg-surface rounded-tl-md rounded-tr-md opacity-30"></div>
              <div className="aspect-[4/5] bg-surface rounded-bl rounded-br-md opacity-30"></div>
            </div>

            {/* Verdict / share CTA */}
            <div className="mt-5">
              <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                Share your sheet
              </p>
              <Link
                href="/"
                className="btn-editorial btn-editorial-primary h-10 w-fit px-4 text-[9px] uppercase tracking-[0.18em] mt-2"
              >
                Start a new dossier
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating action CTA at bottom */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 text-center"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
          Ready?
        </span>
        <Link
          href="/"
          className="mt-2 btn-editorial btn-editorial-primary h-11 w-fit px-6 text-[10px] uppercase tracking-[0.16em]"
        >
          <span>Begin your sheet</span>
        </Link>
      </motion.div>
    </section>
  );
}
