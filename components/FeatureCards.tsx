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

const CARD = "surface-card surface-card-hover spotlight p-6 sm:p-8";

function CardTop({
  index,
  label,
}: {
  index: string;
  label: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
        {label}
      </span>
      <span className="font-mono text-[9px] text-accent/50">{index}</span>
    </div>
  );
}

function Icon({ name }: { name: "curve" | "mask" | "pass" | "map" }) {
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

  if (name === "curve") {
    return (
      <svg {...common}>
        <path d="M3 20V10" />
        <path d="M7.5 20V6" />
        <path d="M12 20V3" />
        <path d="M16.5 20v-8" />
        <path d="M21 20v-5" />
      </svg>
    );
  }
  if (name === "mask") {
    return (
      <svg {...common}>
        <path d="M4 5h16v5a8 8 0 0 1-16 0V5Z" />
        <path d="M8 10h.01M16 10h.01M9 15c1.8 1.4 4.2 1.4 6 0" />
      </svg>
    );
  }
  if (name === "pass") {
    return (
      <svg {...common}>
        <rect x="3" y="6" width="18" height="12" rx="2" />
        <path d="M7 10h4M7 14h7M16.5 10.5v3" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M9 4 3 7v13l6-3 6 3 6-3V4l-6 3-6-3Z" />
      <path d="M9 4v13M15 7v13" />
    </svg>
  );
}

const GENRES = [
  { label: "Drama", value: 78 },
  { label: "Science fiction", value: 54 },
  { label: "Mystery", value: 31 },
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
            An X-ray for your{" "}
            <span className="text-gradient-warm italic">film taste.</span>
          </motion.h2>
        </div>
        <motion.div variants={fadeUp} custom={2} className="max-w-sm lg:pb-1">
          <p className="text-sm leading-relaxed text-muted">
            Not another star-count summary. Boxdit reads the patterns beneath
            your ratings — the eras, genres, faces, and fixations that make your
            taste yours.
          </p>
        </motion.div>
      </motion.div>

      {/* Bento grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {/* Critical curve */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          custom={3}
          className={`${CARD} flex flex-col lg:col-span-7`}
        >
          <CardTop index="01" label="Critical spectrum" />

          <div className="mt-8 flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/[0.08] text-accent">
              <Icon name="curve" />
            </span>
            <div>
              <h3 className="font-display text-3xl font-light tracking-tight text-ivory sm:text-[2rem]">
                The critical curve
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                An honest look at how you rate. Generous four-star romantic or
                austere half-star skeptic — the distribution never lies.
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-1 flex-col justify-end">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                  Mean rating
                </span>
                <p className="mt-1 font-display text-4xl font-light leading-none text-ivory">
                  3.68<span className="ml-1 text-base text-accent">★</span>
                </p>
              </div>
              <span className="rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-accent-bright">
                Peak at 4.0 ★
              </span>
            </div>

            <div className="mt-5 rounded-2xl border border-line bg-white/[0.02] p-4">
              <div className="flex h-28 items-end gap-2">
                {[10, 16, 26, 44, 62, 82, 100, 68, 38, 18].map((height, index) => {
                  const isPeak = index === 6;
                  return (
                    <div
                      key={index}
                      className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                    >
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 0.8,
                          delay: 0.25 + index * 0.04,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className={`w-full ${
                          isPeak ? "chart-bar-active" : "chart-bar opacity-55"
                        }`}
                      />
                      <span className="font-mono text-[7px] text-faint">
                        {["½", "1", "1½", "2", "2½", "3", "3½", "4", "4½", "5"][index]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.article>

        {/* Archetypes */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          custom={4}
          className={`${CARD} flex flex-col lg:col-span-5`}
        >
          <CardTop index="02" label="Diagnosis" />

          <div className="mt-8 flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-terracotta/25 bg-terracotta/[0.08] text-terracotta">
              <Icon name="mask" />
            </span>
            <div>
              <h3 className="font-display text-3xl font-light tracking-tight text-ivory sm:text-[2rem]">
                Taste archetypes
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A literary reading of your cinephilic psyche, narrative
                obsessions, and recurring directors.
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-1 flex-col justify-end">
            <div className="rounded-2xl border border-line bg-gradient-to-b from-white/[0.035] to-transparent p-5">
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                Example diagnosis
              </span>
              <p className="mt-2 font-display text-[1.65rem] italic font-light leading-tight text-ivory">
                &ldquo;The Auteur Loyalist&rdquo;
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["Villeneuve", "Nolan", "Fincher"].map((name) => (
                  <span
                    key={name}
                    className="rounded-full border border-line bg-white/[0.02] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-muted"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.article>

        {/* Shareable pass */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          custom={5}
          className={`${CARD} flex flex-col lg:col-span-5`}
        >
          <CardTop index="03" label="Export" />

          <div className="mt-8 flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sage/25 bg-sage/[0.08] text-sage">
              <Icon name="pass" />
            </span>
            <div>
              <h3 className="font-display text-3xl font-light tracking-tight text-ivory sm:text-[2rem]">
                Dossier, ready to share
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                A typography-first credential designed for group chats, grids,
                and print-proud cinephiles.
              </p>
            </div>
          </div>

          <div className="mt-9 flex flex-1 items-end">
            <div className="w-full overflow-hidden rounded-2xl border border-accent/20 bg-[#0a0b0c]">
              <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
                <span className="font-mono text-[7px] uppercase tracking-[0.22em] text-faint">
                  Boxdit · accreditation pass
                </span>
                <span className="font-mono text-[7px] text-accent/70">Nº 01</span>
              </div>
              <div className="px-4 py-4 text-center">
                <span className="font-mono text-[7px] uppercase tracking-[0.24em] text-faint">
                  Official archetype
                </span>
                <p className="mt-1.5 font-display text-xl italic font-light text-ivory">
                  &ldquo;The Thoughtful Cinephile&rdquo;
                </p>
                <div className="mt-4 grid grid-cols-3 divide-x divide-line border-t border-line pt-3">
                  {[
                    ["Films", "405"],
                    ["Mean", "3.68"],
                    ["Index", "91"],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-faint">
                        {label}
                      </p>
                      <p className="mt-0.5 font-display text-base font-light text-ivory">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.article>

        {/* The long view */}
        <motion.article
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          custom={6}
          className={`${CARD} flex flex-col lg:col-span-7`}
        >
          <CardTop index="04" label="The long view" />

          <div className="mt-8 flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/[0.08] text-accent">
              <Icon name="map" />
            </span>
            <div>
              <h3 className="font-display text-3xl font-light tracking-tight text-ivory sm:text-[2rem]">
                The long view
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                Decade by decade, genre by genre. See where your viewing life
                actually lives, and which stories keep pulling you back.
              </p>
            </div>
          </div>

          <div className="mt-9 grid flex-1 gap-8 sm:grid-cols-2">
            <div className="space-y-4">
              {GENRES.map((genre, index) => (
                <div key={genre.label}>
                  <div className="mb-1.5 flex items-baseline justify-between font-mono text-[9px] uppercase tracking-[0.12em]">
                    <span className="text-muted">{genre.label}</span>
                    <span className="text-faint">{genre.value}%</span>
                  </div>
                  <div className="progress-track">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${genre.value}%` }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.9,
                        delay: 0.2 + index * 0.1,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="progress-fill"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                ["Defining era", "2010s"],
                ["Mean year", "2014"],
                ["Rewatches", "62"],
                ["Countries", "24"],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-xl border border-line bg-white/[0.02] px-3 py-2.5"
                >
                  <span className="font-mono text-[7px] uppercase tracking-[0.16em] text-faint">
                    {label}
                  </span>
                  <p className="mt-0.5 font-display text-xl font-light leading-none text-ivory">
                    {value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
