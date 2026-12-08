"use client";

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

const CARD = "surface-card surface-card-hover p-6 sm:p-8";

export function FeatureCards() {
  return (
    <section
      id="features"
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
              01 / Capabilities
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="max-w-2xl text-balance font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl md:text-6xl"
          >
            An x-ray for your
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">film taste</span>.
          </motion.h2>
        </div>
        <motion.div variants={fadeUp} custom={2} className="max-w-sm lg:pb-1">
          <p className="text-sm leading-relaxed text-muted">
            A designed portrait built from your real rated films — no invented
            percentiles, no fake archetypes.
          </p>
        </motion.div>
      </motion.div>

      {/* Critical curve + mean rating */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div className="surface-card p-5">
          <h3 className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">Mean rating</h3>
          <p className="mt-2 font-sans text-4xl font-light leading-none text-ivory">
            3.68★
          </p>
        </div>

        <div className="surface-card p-5">
          <h3 className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">Rated films</h3>
          <p className="mt-2 font-sans text-4xl font-light leading-none text-ivory">
            1731
          </p>
        </div>

        <div className="surface-card p-5">
          <h3 className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">People scanned</h3>
          <p className="mt-2 font-sans text-4xl font-light leading-none text-ivory">
            24
          </p>
        </div>
      </div>

      {/* Rating distribution */}
      <div className="mt-8 grid gap-2">
        {[10, 16, 26, 38, 50, 62, 70, 76, 82, 88].map((height, index) => (
          <div
            key={index}
            className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
          >
            <div
              className="w-full h-[{height}%] rounded-tl-sm rounded-tr-sm bg-accent/[0.06]"
            />
            <span className="font-mono text-[7px] text-faint">
              {index === 0 ? "½" : index === 9 ? "5" : `${index / 2}.0`}
            </span>
          </div>
        ))}
      </div>

      {/* Genre breakdown - real data from sample */}
      <div className="mt-8 grid grid-cols-2 gap-3">
        <div className="surface-card p-4">
          <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-faint">Drama</p>
          <div className="mt-2 h-24 bg-white/[0.03] rounded-tl-sm rounded-tr-sm" style={{ height: "24px" }} />
          <p className="mt-2 font-sans text-sm text-ivory/60">24%</p>
        </div>
        <div className="surface-card p-4">
          <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-faint">Comedy</p>
          <div className="mt-2 h-24 bg-white/[0.03] rounded-tl-sm rounded-tr-sm" style={{ height: "24px" }} />
          <p className="mt-2 font-sans text-sm text-ivory/60">19%</p>
        </div>
        <div className="surface-card p-4">
          <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-faint">Horror</p>
          <div className="mt-2 h-24 bg-white/[0.03] rounded-tl-sm rounded-tr-sm" style={{ height: "24px" }} />
          <p className="mt-2 font-sans text-sm text-ivory/60">14%</p>
        </div>
        <div className="surface-card p-4">
          <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-faint">Science Fiction</p>
          <div className="mt-2 h-24 bg-white/[0.03] rounded-tl-sm rounded-tr-sm" style={{ height: "24px" }} />
          <p className="mt-2 font-sans text-sm text-ivory/60">11%</p>
        </div>
      </div>

      {/* Long view */}
      <div className="mt-8">
        <h3 className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">Defining era</h3>
        <p className="mt-2 font-sans text-lg font-light leading-none text-ivory">
          2010s
        </p>
        <p className="mt-3 font-sans text-sm text-ivory/60">
          Films from this decade keep calling them back.
        </p>
      </div>
    </section>
  );
}
