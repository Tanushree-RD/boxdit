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
              02 / Specimen artifact
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="max-w-2xl text-balance font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl md:text-6xl"
          >
            A portrait of your taste,{" "}
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">worth keeping.</span>
          </motion.h2>
        </div>
        <motion.p
          variants={fadeUp}
          custom={2}
          className="max-w-sm text-sm leading-relaxed text-muted lg:pb-1"
        >
          A contact sheet built from your public Letterboxd profile — the cover,
          the closest taste twin, the signature film, and the gaps worth chasing.
        </motion.p>
      </motion.div>

      {/* Cover / verdict snapshot */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
        custom={3}
        className="surface-card relative overflow-hidden rounded-[1.75rem] p-6 sm:p-8"
      >
        <div className="absolute inset-0">
          <div
            className="pointer-events-none absolute -right-20 -top-20 h-[20rem] w-[20rem] rounded-full blur-[60px]"
            style={{ background: "linear-gradient(135deg, #c6bca9 0%, transparent 70%)" }}
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-[1.75rem] border border-line bg-white/[0.02]"
          />
        </div>

        <div className="relative grid gap-2 sm:grid-cols-3 sm:grid-cols-4">
          {/* Verdigris placeholder for cover poster */}
          <div className="relative aspect-[2/3] shrink-0 overflow-hidden bg-surface sm:h-32 sm:w-40">
            <span className="absolute left-1.5 top-1.5 bg-ink/75 px-1.5 py-0.5 font-mono text-[7px] tracking-[0.1em] text-ivory/80">
              01
            </span>
          </div>

          {/* Twin placeholder */}
          <div className="relative aspect-[2/3] shrink-0 overflow-hidden bg-surface sm:h-32 sm:w-40">
            <span className="absolute left-1.5 top-1.5 bg-ink/75 px-1.5 py-0.5 font-mono text-[7px] tracking-[0.1em] text-ivory/80">
              02
            </span>
          </div>

          {/* Signature placeholder */}
          <div className="relative aspect-[2/3] shrink-0 overflow-hidden bg-surface sm:h-32 sm:w-40">
            <span className="absolute left-1.5 top-1.5 bg-ink/75 px-1.5 py-0.5 font-mono text-[7px] tracking-[0.1em] text-ivory/80">
              03
            </span>
          </div>

          {/* Blind spot placeholder */}
          <div className="relative aspect-[2/3] shrink-0 overflow-hidden bg-surface sm:h-32 sm:w-40">
            <span className="absolute left-1.5 top-1.5 bg-ink/75 px-1.5 py-0.5 font-mono text-[7px] tracking-[0.1em] text-ivory/80">
              04
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
            Cover
          </span>
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent-bright">Twin</span>
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent">Signature</span>
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">Blind spot</span>
        </div>
      </motion.div>

      {/* Mirror & Map summary */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Mirror: taste twin */}
        <div>
          <h3 className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">Taste twin</h3>
          <p className="mt-2 font-sans text-lg font-light tracking-tight text-ivory">
            No shared ratings yet — add some ratings or follow more people.
          </p>
        </div>

        {/* Map: signature film */}
        <div>
          <h3 className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">Signature film</h3>
          <p className="mt-2 font-sans text-lg font-light tracking-tight text-ivory">
            Not enough rated films — add ratings to see your signature.
          </p>
        </div>
      </div>

      {/* Launch CTA */}
      <div className="mt-8">
        <Link
          href="/"
          className="btn-editorial btn-editorial-primary h-10 w-full px-6 text-[9px] uppercase tracking-[0.18em]"
        >
          Open Letterboxd ↗
        </Link>
      </div>
    </section>
  );
}
