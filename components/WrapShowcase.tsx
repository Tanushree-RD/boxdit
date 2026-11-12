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

const FILMS = [
  {
    title: "Blade Runner 2049",
    year: "2017",
    rating: "5.0",
    art: "linear-gradient(155deg, #1b120c 0%, #52301a 40%, #c07b3c 100%)",
    span: "row-span-2",
  },
  {
    title: "Arrival",
    year: "2016",
    rating: "4.5",
    art: "linear-gradient(155deg, #101b1d 0%, #29494b 46%, #7d9d8d 100%)",
    span: "",
  },
  {
    title: "Interstellar",
    year: "2014",
    rating: "4.5",
    art: "linear-gradient(155deg, #101420 0%, #28344e 46%, #7e8ba7 100%)",
    span: "",
  },
  {
    title: "Dune: Part Two",
    year: "2024",
    rating: "5.0",
    art: "linear-gradient(155deg, #21110c 0%, #61301f 44%, #d0804a 100%)",
    span: "col-span-2",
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
              02 / Specimen artifact
            </span>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="max-w-2xl text-balance font-display text-4xl font-light leading-[0.98] tracking-tight text-ivory sm:text-5xl md:text-6xl"
          >
            A portrait of your taste,{" "}
            <span className="text-gradient-warm italic">worth keeping.</span>
          </motion.h2>
        </div>
        <motion.p
          variants={fadeUp}
          custom={2}
          className="max-w-sm text-sm leading-relaxed text-muted lg:pb-1"
        >
          Every dossier is composed like a small publication: a cover, a
          diagnosis, a canon, and the numbers underneath it all.
        </motion.p>
      </motion.div>

      {/* Dossier spread */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={fadeUp}
        custom={3}
        className="surface-card relative overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]"
      >
        {/* Ambient panel glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full blur-[100px]"
          style={{
            background:
              "radial-gradient(circle, rgba(232,181,111,0.14) 0%, transparent 68%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 -left-32 h-[26rem] w-[26rem] rounded-full blur-[110px]"
          style={{
            background:
              "radial-gradient(circle, rgba(217,141,106,0.09) 0%, transparent 68%)",
          }}
        />

        <div className="relative grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Narration */}
          <div className="flex flex-col justify-between border-b border-line p-7 sm:p-10 lg:border-b-0 lg:border-r lg:p-12">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="chip border-accent/25 bg-accent/[0.06] text-accent-bright">
                  Specimen · @alex_cinema
                </span>
                <span className="chip">Annual dossier 2026</span>
              </div>

              <p className="mt-9 font-mono text-[9px] uppercase tracking-[0.26em] text-faint">
                Diagnosed archetype
              </p>
              <h3 className="mt-3 max-w-md font-display text-4xl italic font-light leading-[1.02] tracking-tight text-ivory sm:text-5xl">
                &ldquo;The Atmospheric Futurist&rdquo;
              </h3>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
                A heavy predilection for speculative fiction, high-contrast
                cinematography, and slow existential pacing. Ranked in the top
                2% of Letterboxd runtime commitment.
              </p>

              <div className="mt-9 space-y-0 divide-y divide-line border-y border-line">
                {[
                  ["Key allegiance", "Denis Villeneuve · 4.6 ★ mean"],
                  ["Genre alignment", "Sci-Fi 44% · Drama 32% · Mystery 16%"],
                  ["Defining era", "2010s · 38% of viewings"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-baseline justify-between gap-2 py-3.5"
                  >
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
                      {label}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ivory/80">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/report/karsten"
                className="btn-editorial btn-editorial-primary h-10 text-[9px] tracking-[0.18em]"
              >
                Open specimen dossier →
              </Link>
              <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                248 films logged
              </span>
            </div>
          </div>

          {/* Poster grid */}
          <div className="relative p-5 sm:p-8 lg:p-10">
            <div className="dot-grid absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_at_center,black,transparent_78%)]" />

            <div className="relative">
              <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-faint">
                  Canonical pillars / 04
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-accent/70">
                  Specimen selection
                </span>
              </div>

              <div className="grid h-[26rem] grid-cols-3 grid-rows-2 gap-2.5 sm:h-[30rem] sm:gap-3">
                {FILMS.map((film, index) => (
                  <div
                    key={film.title}
                    className={`poster-art group relative flex flex-col justify-between p-3 transition-transform duration-500 ease-out hover:-translate-y-1 sm:p-4 ${film.span}`}
                    style={{ background: film.art }}
                  >
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-white/65">
                        0{index + 1} / Pillar
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/20 px-2 py-0.5 font-mono text-[7px] text-white/80 backdrop-blur-sm">
                        {film.rating} ★
                      </span>
                    </div>

                    <div className="relative z-10">
                      <p className="font-display text-lg italic font-light leading-[1.05] text-white sm:text-2xl">
                        {film.title}
                      </p>
                      <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.2em] text-white/55">
                        {film.year}
                      </p>
                    </div>

                    <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/[0.03] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                  Compiled from public Letterboxd data
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-accent/70">
                  Boxdit archive · Nº 001
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
