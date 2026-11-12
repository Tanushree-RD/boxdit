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

const RATING_BARS = [6, 10, 16, 28, 44, 66, 88, 100, 72, 40];
const RATING_LABELS = ["½", "1", "1½", "2", "2½", "3", "3½", "4", "4½", "5"];

const MINI_FILMS = [
  {
    title: "Blade Runner 2049",
    year: "2017",
    rating: "5.0",
    art: "linear-gradient(150deg, #2b1f16 0%, #6b4726 42%, #c98a45 100%)",
  },
  {
    title: "Arrival",
    year: "2016",
    rating: "4.5",
    art: "linear-gradient(150deg, #122024 0%, #2c4a4a 46%, #7f9e8d 100%)",
  },
  {
    title: "Dune: Part Two",
    year: "2024",
    rating: "5.0",
    art: "linear-gradient(150deg, #2a1712 0%, #6e3826 48%, #cf7a4a 100%)",
  },
];

const TICKER = [
  "Rating curves",
  "Decade maps",
  "Auteur allegiances",
  "Genre gravity",
  "Diary dispatches",
  "Cinephile index",
  "Runtime devotion",
  "Canonical pillars",
];

function PosterThumb({
  art,
  title,
  className = "",
}: {
  art: string;
  title: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`poster-art relative flex items-end p-1.5 ${className}`}
      style={{ background: art }}
    >
      <span className="absolute left-1.5 top-1.5 z-10 h-1 w-1 rounded-full bg-white/50" />
      <span className="relative z-10 font-display text-[13px] italic leading-none text-white/80">
        {title.charAt(0)}
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:pt-44">
      {/* Local warm light behind the dossier mock */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-[10%] h-[36rem] w-[36rem] rounded-full blur-[110px]"
        style={{
          background:
            "radial-gradient(circle, rgba(232,181,111,0.14) 0%, rgba(232,181,111,0.04) 42%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        {/* ── Copy column ─────────────────────────────────────── */}
        <div className="relative min-w-0">
          <motion.div
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-7 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-accent-bright">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              Cinematic taste intelligence
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
              Ed. 2026
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-2xl text-balance font-display text-[clamp(3.2rem,8vw,6.5rem)] font-light leading-[0.9] tracking-[-0.035em] text-ivory"
          >
            Your Letterboxd,
            <br />
            <span className="text-gradient-warm italic">
              beautifully unfurled.
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-7 max-w-lg text-pretty text-[15px] leading-relaxed text-muted sm:text-base"
          >
            Boxdit reads your public film diary and turns it into a designed
            dossier — rating curves, era maps, auteur allegiances, and the
            unmistakable shape of your taste.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-10"
          >
            <UsernameForm />
          </motion.div>
        </div>

        {/* ── Dossier preview ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -0.6 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full min-w-0 max-w-[34rem] lg:max-w-none"
        >
          {/* Plinth shadow */}
          <div
            aria-hidden="true"
            className="absolute -inset-x-8 bottom-[-3rem] h-24 rounded-[50%] bg-black/60 blur-3xl"
          />

          <div className="relative rounded-[2rem] border border-line-strong bg-white/[0.03] p-2 shadow-[0_50px_120px_-50px_rgba(0,0,0,1)] backdrop-blur-xl">
            <div className="overflow-hidden rounded-[1.55rem] border border-line bg-[#0a0b0c]">
              {/* Dossier masthead */}
              <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-md bg-accent/15 border border-accent/25 font-display text-[11px] italic text-accent-bright">
                    B
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.26em] text-faint">
                    Dossier · 2026
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
                  <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
                </div>
              </div>

              <div className="p-5 sm:p-6">
                {/* Identity */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border border-accent/30 bg-gradient-to-br from-[#3b2a1a] via-[#241a12] to-[#14100c]">
                      <span className="font-display text-xl italic text-accent-bright">
                        K
                      </span>
                      <span className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
                    </div>
                    <div>
                      <p className="font-display text-xl font-light leading-none text-ivory">
                        Karsten
                      </p>
                      <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-faint">
                        @karsten · Letterboxd member
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-sage/25 bg-sage/[0.08] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-sage">
                    Index 91
                  </span>
                </div>

                {/* Archetype */}
                <div className="mt-6">
                  <span className="font-mono text-[8px] uppercase tracking-[0.26em] text-faint">
                    Diagnosed archetype
                  </span>
                  <p className="mt-1.5 font-display text-2xl italic font-light leading-tight text-ivory sm:text-[1.75rem]">
                    &ldquo;The Thoughtful Cinephile&rdquo;
                  </p>
                </div>

                {/* Rating curve */}
                <div className="mt-6 rounded-xl border border-line bg-white/[0.02] p-4">
                  <div className="mb-3 flex items-baseline justify-between">
                    <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                      Rating curve
                    </span>
                    <span className="font-mono text-[8px] text-accent/80">
                      Peak 4.0 ★
                    </span>
                  </div>
                  <div className="flex h-20 items-end gap-1.5">
                    {RATING_BARS.map((value, index) => {
                      const isPeak = index === 7;
                      return (
                        <div
                          key={index}
                          className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                        >
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${value}%` }}
                            transition={{
                              duration: 0.8,
                              delay: 0.55 + index * 0.035,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className={`w-full ${
                              isPeak
                                ? "chart-bar-active"
                                : "chart-bar opacity-60"
                            }`}
                          />
                          <span className="font-mono text-[7px] text-faint">
                            {RATING_LABELS[index]}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Metrics */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {[
                    { label: "Films", value: "405" },
                    { label: "Mean", value: "3.68" },
                    { label: "Era", value: "2010s" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-line bg-white/[0.02] px-3 py-2.5"
                    >
                      <span className="font-mono text-[7px] uppercase tracking-[0.18em] text-faint">
                        {stat.label}
                      </span>
                      <p className="mt-0.5 font-display text-lg font-light leading-none text-ivory">
                        {stat.value}
                        {stat.label === "Mean" && (
                          <span className="ml-0.5 text-[10px] text-accent">
                            ★
                          </span>
                        )}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Recent films */}
                <div className="mt-4 space-y-2">
                  {MINI_FILMS.map((film, index) => (
                    <div
                      key={film.title}
                      className="flex items-center gap-3 rounded-xl border border-line-faint bg-white/[0.015] px-2.5 py-2"
                    >
                      <PosterThumb
                        art={film.art}
                        title={film.title}
                        className="h-11 w-8 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-[13px] leading-tight text-ivory">
                          {film.title}
                        </p>
                        <p className="mt-0.5 font-mono text-[7px] uppercase tracking-[0.14em] text-faint">
                          {film.year} · Screening {String(index + 1).padStart(2, "0")}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-[9px] text-accent">
                        {film.rating} ★
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-line pt-3.5">
                  <span className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                    405 films catalogued
                  </span>
                  <Link
                    href="/report/karsten"
                    className="group inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.18em] text-accent transition-colors hover:text-accent-bright"
                  >
                    Open full dossier
                    <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Floating badge: index */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="animate-float absolute -right-3 top-16 hidden rounded-2xl border border-accent/25 bg-[#0d0e10]/90 px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:block lg:-right-6"
          >
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
              Cinephile index
            </span>
            <p className="mt-1 font-display text-2xl font-light leading-none text-ivory">
              91<span className="ml-0.5 text-xs text-accent">/100</span>
            </p>
            <span className="mt-1.5 block font-mono text-[7px] uppercase tracking-[0.16em] text-sage">
              Top 2% worldwide
            </span>
          </motion.div>

          {/* Floating badge: era */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="animate-float absolute -bottom-24 left-4 hidden rounded-2xl border border-line bg-[#0d0e10]/90 px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:block"
            style={{ animationDelay: "-2.5s" }}
          >
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
              Defining era
            </span>
            <p className="mt-1 font-display text-2xl font-light leading-none text-ivory">
              2010s
            </p>
            <span className="mt-1.5 block font-mono text-[7px] uppercase tracking-[0.16em] text-terracotta">
              38% of all viewings
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Ticker ────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 1 }}
        className="relative z-10 mx-auto mt-24 w-full max-w-7xl overflow-hidden border-y border-line py-3.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] sm:mt-28"
      >
        <div className="animate-marquee flex w-max items-center gap-8">
          {[...TICKER, ...TICKER].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="flex items-center gap-8 font-mono text-[9px] uppercase tracking-[0.26em] text-faint"
            >
              {item}
              <span className="text-accent/45">✦</span>
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
