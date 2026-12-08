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

const stops = [
  { index: "01", label: "Find your double" },
  { index: "02", label: "Read the map" },
  { index: "03", label: "Share the sheet" },
];

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden px-5 pb-10 pt-24 sm:px-8 sm:pt-28 lg:pt-30">
      <div className="mx-auto grid min-h-[calc(100svh-11.5rem)] w-full max-w-7xl items-center gap-6 lg:grid-cols-[0.94fr_1.06fr] lg:gap-2">
        <div className="relative z-10 order-1 min-w-0">
          <motion.div
            custom={0}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-faint"
          >
            <span className="relative flex h-1.5 w-1.5 items-center justify-center">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="text-accent">The Mirror &amp; The Map</span>
            <span aria-hidden="true" className="text-foreground/20">
              /
            </span>
            <span>For Letterboxd</span>
          </motion.div>

          <motion.h1
            custom={1}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-[min(13ch,100%)] text-[clamp(3.1rem,7.2vw,6.6rem)] font-medium leading-[0.87] tracking-[-0.065em] text-foreground"
          >
            Your{" "}
            <span className="font-display font-light italic tracking-[-0.035em] text-accent">
              taste
            </span>
            ,
            <br />
            from the outside.
          </motion.h1>

          <motion.p
            custom={2}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-md text-pretty text-[15px] leading-relaxed text-muted sm:text-[17px]"
          >
            A mirror for your ratings. A map for what you&apos;ve missed. Drawn
            from the films Letterboxd rates highest.
          </motion.p>

          <motion.div
            custom={3}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            className="mt-7 max-w-md"
          >
            <UsernameForm />
          </motion.div>

          <motion.div
            custom={4}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
            variants={fadeUp}
            className="mt-8 grid max-w-md grid-cols-3 gap-px border-y border-line bg-line/60"
          >
            {stops.map((stop) => (
              <div key={stop.index} className="bg-background/70 px-2 py-3 sm:px-3">
                <span className="font-mono text-[8px] tracking-[0.1em] text-accent">
                  {stop.index}
                </span>
                <p className="mt-1.5 text-[10px] leading-tight text-muted sm:text-[11px]">
                  {stop.label}
                </p>
              </div>
            ))}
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
        className="mx-auto mt-8 flex w-full max-w-7xl items-center justify-between border-t border-line pt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-faint sm:mt-10"
      >
        <span className="flex items-center gap-2.5">
          <span className="relative flex h-4 w-4 items-center justify-center rounded-full border border-line">
            <span className="h-1 w-1 animate-pulse rounded-full bg-accent" />
          </span>
          Scroll to explore
        </span>
        <span className="hidden items-center gap-2 sm:flex">
          <span className="h-px w-10 bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
          Film 01 / 03
        </span>
        <span className="flex items-center gap-2">
          <span className="h-px w-6 bg-accent/50" />
          The canon
        </span>
      </motion.div>
    </section>
  );
}
