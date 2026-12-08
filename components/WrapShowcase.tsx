"use client";

import Link from "next/link";
import { motion } from "framer-motion";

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

const frames = [
  {
    number: "01",
    label: "Cover",
    note: "Verdict and rating",
  },
  {
    number: "02",
    label: "Mirror",
    note: "Twin and circle canon",
  },
  {
    number: "03",
    label: "Signature",
    note: "The film that is you",
  },
  {
    number: "04",
    label: "Blind spot",
    note: "The gap worth fixing",
  },
];

export function WrapShowcase() {
  return (
    <section
      id="showcase"
      className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      {/* Section header */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="mb-12 flex flex-col gap-6 border-b border-line pb-10 sm:mb-16 lg:flex-row lg:items-end lg:justify-between"
      >
        <div>
          <motion.div variants={fadeUp} custom={0} className="mb-5">
            <span className="eyebrow eyebrow-dot eyebrow-accent">
              02 / The specimen
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="max-w-2xl text-balance font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl md:text-6xl"
          >
            A contact sheet, not a score.
          </motion.h2>
        </div>
        <motion.p
          variants={fadeUp}
          custom={2}
          className="max-w-sm text-sm leading-relaxed text-muted lg:pb-1"
        >
          A real report, built from a public Letterboxd library. The layout is
          the same for everyone; the posters, the accent and the verdict are
          yours.
        </motion.p>
      </motion.div>

      {/* Specimen sheet */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
        custom={3}
        className="surface-card relative overflow-hidden rounded-[1.75rem] p-5 sm:p-8"
      >
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-[0.07]" />

        <div className="relative">
          {/* Sheet header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                Live specimen
              </span>
              <span className="h-1 w-1 rounded-full bg-accent" />
              <span className="font-mono text-[10px] tracking-[0.08em] text-ivory">
                @da7e
              </span>
            </div>
            <Link
              href="/report/da7e"
              className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent transition-colors hover:text-accent-bright"
            >
              Open the report ↗
            </Link>
          </div>

          {/* Four-frame contact sheet */}
          <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {frames.map((frame, index) => (
              <figure key={frame.number} className="min-w-0">
                <div
                  className="relative aspect-[2/3] overflow-hidden rounded-sm border border-line"
                  style={{
                    background:
                      index % 2 === 0
                        ? "linear-gradient(155deg, #141518 0%, #0b0c0e 72%)"
                        : "linear-gradient(155deg, #111316 0%, #0a0b0d 72%)",
                  }}
                >
                  <span className="absolute left-2 top-2 font-mono text-[8px] tracking-[0.14em] text-faint">
                    {frame.number}
                  </span>
                  <span className="absolute inset-x-0 bottom-0 border-t border-line/60 bg-[#08090a]/85 px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-muted">
                    {frame.label}
                  </span>
                </div>
                <figcaption className="mt-2 font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-faint">
                  {frame.note}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Explanation */}
          <div className="mt-8 grid gap-6 border-t border-line pt-6 md:grid-cols-2">
            <div>
              <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                The Mirror
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Your closest twin, your opposite, and the films your circle
                shares that are still missing from your diary — all computed
                from ratings you both made.
              </p>
            </div>
            <div>
              <h3 className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                The Map
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A signature film you actually rated, with reasons you can check.
                Beside it, the blind spots: a decade, a language, a director
                your library keeps avoiding.
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/report/da7e"
              className="btn-editorial btn-editorial-primary h-10 px-5 text-[9px] uppercase tracking-[0.18em]"
            >
              Open the live specimen
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/report/nalyd"
              className="btn-editorial btn-editorial-ghost h-10 px-4 text-[9px] uppercase tracking-[0.16em]"
            >
              Another profile
            </Link>
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
              Placeholder frames — posters load in the report
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
