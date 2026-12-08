"use client";

import { motion, useReducedMotion } from "framer-motion";
import { UsernameForm } from "./UsernameForm";
import { PosterDeck } from "./landing/PosterDeck";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      delay: index * 0.09,
    },
  }),
};

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-5 pb-10 pt-28 sm:px-8 sm:pt-36 lg:pt-40">
      <div className="mx-auto grid min-h-[calc(100svh-10rem)] w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:gap-4">
        <div className="relative z-10 order-1 min-w-0">
          <motion.div
            custom={0}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/55"
          >
            <span className="relative flex h-1.5 w-1.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="text-accent-bright">The Mirror &amp; The Map</span>
            <span aria-hidden="true" className="text-white/20">
              /
            </span>
            <span>For Letterboxd</span>
          </motion.div>

          <motion.h1
            custom={1}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            className="mt-7 max-w-[min(13ch,100%)] text-[clamp(3rem,7.4vw,6.8rem)] font-medium leading-[0.86] tracking-[-0.065em] text-ivory"
          >
            Your taste,
            <br />
            <span className="text-accent">from the outside.</span>
          </motion.h1>

          <motion.p
            custom={2}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted sm:text-lg"
          >
            A mirror for your ratings. A map for what you&apos;ve missed.
          </motion.p>

          <motion.div
            custom={3}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            className="mt-8 max-w-xl"
          >
            <UsernameForm />
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="order-2 min-w-0"
        >
          <PosterDeck />
        </motion.div>
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="mx-auto mt-8 flex w-full max-w-7xl items-center justify-between border-t border-white/[0.06] pt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-white/45 sm:mt-10"
      >
        <span>Scroll to explore</span>
        <span className="flex items-center gap-2">
          <span className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
          01 — 03
        </span>
      </motion.div>
    </section>
  );
}
