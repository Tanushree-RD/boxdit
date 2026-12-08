"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    phase: "Read",
    title: "Enter a public handle",
    description:
      "Type your Letterboxd username. No passwords, credentials, or third-party permissions required — just the profile you already share.",
    meta: "Public data only",
    icon: "link",
  },
  {
    number: "02",
    phase: "Compute",
    title: "We read the library",
    description:
      "Your ratings, diary, watchlist, release years, genres and the people you follow are gathered into one archive, then sampled for film metadata.",
    meta: "Deterministic sample",
    icon: "scan",
  },
  {
    number: "03",
    phase: "Compose",
    title: "Your sheet is made",
    description:
      "The Mirror names your closest twin and your circle canon. The Map finds your signature film and the gaps around it. Then the sheet is yours to keep and share.",
    meta: "Yours to keep",
    icon: "spark",
  },
];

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

function StepIcon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className: "h-4 w-4",
    "aria-hidden": true,
  };

  if (name === "link") {
    return (
      <svg {...common}>
        <path d="M10 13a5 5 0 0 0 7.1.1l2-2a5 5 0 0 0-7-7.1l-1.1 1.1" />
        <path d="M14 11a5 5 0 0 0-7.1-.1l-2 2a5 5 0 0 0 7 7.1l1.1-1.1" />
      </svg>
    );
  }
  if (name === "scan") {
    return (
      <svg {...common}>
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <path d="M4 12h16" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
    </svg>
  );
}

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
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
              03 / Methodology
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="max-w-2xl text-balance font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl md:text-6xl"
          >
            From ratings to{" "}
            <span className="text-gradient-warm italic">a sheet.</span>
          </motion.h2>
        </div>
        <motion.p
          variants={fadeUp}
          custom={2}
          className="max-w-sm text-sm leading-relaxed text-muted lg:pb-1"
        >
          Three transparent stages turn a public profile into a shareable
          sheet. Reports are cached briefly so repeat views stay fast; every
          claim still points back to the page it came from.
        </motion.p>
      </motion.div>

      {/* Steps */}
      <div className="relative">
        {/* connector */}
        <div
          aria-hidden="true"
          className="absolute left-[16%] right-[16%] top-[4.6rem] hidden border-t border-dashed border-line lg:block"
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              variants={fadeUp}
              custom={index + 3}
              className="surface-card surface-card-hover spotlight relative p-6 sm:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="text-gradient-warm font-display text-5xl font-light leading-none tracking-tight">
                  {step.number}
                </span>
                <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full border border-accent/25 bg-[#0c0d0f] text-accent shadow-[0_0_0_5px_#0c0d0f]">
                  <StepIcon name={step.icon} />
                </span>
              </div>

              <p className="mt-7 font-mono text-[9px] uppercase tracking-[0.24em] text-accent/70">
                Phase {step.number} / {step.phase}
              </p>
              <h3 className="mt-2.5 font-display text-2xl font-light tracking-tight text-ivory sm:text-[1.7rem]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.description}
              </p>

              <div className="mt-7 flex items-center justify-between border-t border-line pt-4">
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                  Status
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-sage">
                  <span className="h-1 w-1 rounded-full bg-sage" />
                  {step.meta}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Reassurance band */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl border border-accent/15 bg-gradient-to-r from-accent/[0.07] via-transparent to-transparent px-6 py-5 sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/25 bg-accent/[0.08] text-accent">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-3.5 w-3.5"
              aria-hidden="true"
            >
              <rect x="4" y="10" width="16" height="10" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
          </span>
          <p className="text-sm text-ivory/80">
            No passwords. No sign-up. Only what you already made public.
          </p>
        </div>
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
          Read from public Letterboxd pages
        </span>
      </motion.div>
    </section>
  );
}
