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

const previewFrames = [
  { number: "01", label: "Cover" },
  { number: "02", label: "Mirror" },
  { number: "03", label: "Signature" },
  { number: "04", label: "Blind spot" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:pt-44">
      {/* Section header */}
      <div className="border-b border-line pb-3">
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
          Boxdit / The Mirror & The Map
        </span>
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-start gap-14 pt-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:pt-16">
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
              <span className="relative flex h-1.5 w-1.5 items-center justify-center">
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
            className="max-w-xl text-balance font-sans text-[clamp(2.75rem,6vw,5.25rem)] font-light leading-[0.92] tracking-[-0.035em] text-ivory"
          >
            Enter your <span className="italic">Letterboxd</span>
            <br />
            <span className="text-accent">username</span> below.
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 max-w-lg text-sm leading-relaxed text-muted sm:text-base"
          >
            We read your public profile and turn it into a contact sheet: The
            Mirror (your closest taste twin), The Map (your signature film and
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

        {/* Right column: sheet preview */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -0.6 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full min-w-0 max-w-[25rem]"
        >
          <div className="relative rounded-[1.5rem] border border-line bg-[#0a0b0c] p-3 sm:p-4">
            {/* Sheet masthead */}
            <div className="flex items-center justify-between border-b border-line px-2 pb-3.5 pt-1">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-full border border-accent/30 bg-surface">
                  <span className="font-sans text-lg font-medium text-accent">
                    ?
                  </span>
                </div>
                <div>
                  <p className="font-sans text-lg font-light leading-none text-ivory">
                    Your sheet
                  </p>
                  <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                    @username · Letterboxd
                  </p>
                </div>
              </div>

              <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                Preview
              </span>
            </div>

            {/* 2 × 2 contact sheet */}
            <div className="grid grid-cols-2 gap-2 pt-3">
              {previewFrames.map((frame, index) => (
                <div
                  key={frame.number}
                  className="relative aspect-[2/3] overflow-hidden rounded-sm border border-line bg-[#111215]"
                  style={{
                    background:
                      index % 3 === 1
                        ? "linear-gradient(150deg, #15171b 0%, #0d0e10 70%)"
                        : index % 3 === 2
                          ? "linear-gradient(150deg, #101215 0%, #0b0c0e 65%)"
                          : "linear-gradient(150deg, #131417 0%, #0c0d0f 70%)",
                  }}
                >
                  <span className="absolute left-2 top-2 font-mono text-[8px] tracking-[0.14em] text-faint">
                    {frame.number}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 border-t border-line/60 bg-[#08090a]/80 px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                    {frame.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Sheet footer */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line px-2 pb-1 pt-3.5">
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
                Mirror · Map · Evidence · Diary
              </p>
              <Link
                href="/report/da7e"
                className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent transition-colors hover:text-accent-bright"
              >
                See a live report ↗
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
