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

const features = [
  {
    index: "01",
    label: "The Mirror",
    title: "Find your closest twin",
    body: "We compare your ratings with the people you follow and name the profile whose taste runs closest to yours. Then the circle canon: the films your people love that you have not logged.",
    meta: "Up to 24 people you follow",
  },
  {
    index: "02",
    label: "The Map",
    title: "Read your signature",
    body: "One rated film becomes your signature, chosen from genre, era, runtime and community rating. Around it, the gaps: a missing decade, a language you avoid, a director you keep circling.",
    meta: "Rated films only",
  },
  {
    index: "03",
    label: "The Sheet",
    title: "Share the whole picture",
    body: "A real 9:16 image with your verdict, twin, signature film and one blind spot. Preview it in the report, download the PNG, or send it straight to your phone.",
    meta: "1080 × 1920 PNG",
  },
];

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
            The Mirror and the Map.
          </motion.h2>
        </div>
        <motion.div variants={fadeUp} custom={2} className="max-w-sm lg:pb-1">
          <p className="text-sm leading-relaxed text-muted">
            Two lenses on your film taste, built only from public ratings and
            the people you follow. No invented percentiles, no fake archetypes.
          </p>
        </motion.div>
      </motion.div>

      {/* Capability columns */}
      <div className="grid gap-4 md:grid-cols-3">
        {features.map((feature, index) => (
          <motion.article
            key={feature.index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            custom={index}
            className="surface-card flex flex-col p-6 sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-line pb-4">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                {feature.label}
              </span>
              <span className="font-mono text-[9px] text-accent/60">
                {feature.index}
              </span>
            </div>

            <h3 className="mt-6 font-sans text-2xl font-light leading-tight tracking-tight text-ivory">
              {feature.title}
            </h3>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
              {feature.body}
            </p>
            <p className="mt-8 border-t border-line pt-4 font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
              {feature.meta}
            </p>
          </motion.article>
        ))}
      </div>

      {/* Data promise */}
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-40px" }}
        variants={fadeUp}
        custom={3}
        className="mt-10 max-w-2xl font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-faint"
      >
        Every claim traces back to a rated film, a followed profile, or a
        public Letterboxd page.
      </motion.p>
    </section>
  );
}
