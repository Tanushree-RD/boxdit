"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { getPoster, SAMPLE_PROFILE, TOP_FILMS } from "@/lib/landing/sample";

const fan = [
  {
    slug: "in-the-mood-for-love",
    x: -252,
    y: 38,
    z: -140,
    rotateY: 25,
    rotateZ: -8,
    scale: 0.74,
    width: 180,
    className: "hidden lg:flex",
  },
  {
    slug: "the-godfather",
    x: -136,
    y: 12,
    z: -60,
    rotateY: 12,
    rotateZ: -3,
    scale: 0.88,
    width: 202,
    className: "",
  },
  {
    slug: "the-shawshank-redemption",
    x: 0,
    y: 0,
    z: 0,
    rotateY: 0,
    rotateZ: 0,
    scale: 1,
    width: 252,
    className: "",
  },
  {
    slug: "spirited-away",
    x: 136,
    y: 16,
    z: -60,
    rotateY: -12,
    rotateZ: 3,
    scale: 0.88,
    width: 202,
    className: "",
  },
  {
    slug: "parasite",
    x: 252,
    y: 42,
    z: -140,
    rotateY: -25,
    rotateZ: 8,
    scale: 0.74,
    width: 180,
    className: "hidden lg:flex",
  },
];

const centreFilm = getPoster("the-shawshank-redemption");
const supportingFilm = getPoster("the-godfather");
const yearRange = `${Math.min(...TOP_FILMS.map((film) => film.year))} — ${Math.max(
  ...TOP_FILMS.map((film) => film.year),
)}`;

export function PosterDeck() {
  const deckRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 110, damping: 18, mass: 0.6 });
  const rotateY = useSpring(0, { stiffness: 110, damping: 18, mass: 0.6 });

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const rect = deckRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 10);
    rotateX.set(-py * 7);
  };

  const reset = () => {
    rotateY.set(0);
    rotateX.set(0);
  };

  return (
    <div className="relative w-full">
      <div
        ref={deckRef}
        onPointerMove={handleMove}
        onPointerLeave={reset}
        className="relative flex h-[370px] w-full items-center justify-center [perspective:1500px] sm:h-[490px] lg:h-[540px] xl:h-[590px]"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/14 blur-[100px]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[21rem] w-[21rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/70 sm:h-[27rem] sm:w-[27rem] lg:h-[31rem] lg:w-[31rem]" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-px w-[56%] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent via-accent/25 to-transparent" />

        <div className="relative h-[500px] w-[680px] shrink-0 scale-[0.55] sm:scale-[0.82] lg:scale-[0.76] xl:scale-[0.93] 2xl:scale-100">
          <motion.div
            style={{
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            className="absolute inset-0 [transform-style:preserve-3d]"
          >
            {fan.map((card, index) => {
              const poster = getPoster(card.slug);
              return (
                <div
                  key={card.slug}
                  className={`absolute inset-0 flex items-center justify-center ${card.className}`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: card.y + 34 }}
                    animate={
                      reduceMotion
                        ? { opacity: 1, y: card.y }
                        : {
                            opacity: 1,
                            y: [card.y, card.y - 9, card.y],
                          }
                    }
                    transition={{
                      opacity: { duration: 0.8, delay: 0.2 + index * 0.08 },
                      y: reduceMotion
                        ? { duration: 0 }
                        : {
                            duration: 7 + index,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: index * 0.3,
                          },
                    }}
                    style={{
                      x: card.x,
                      z: card.z,
                      rotateY: card.rotateY,
                      rotateZ: card.rotateZ,
                      scale: card.scale,
                      width: card.width,
                      transformStyle: "preserve-3d",
                    }}
                    className="relative will-change-transform"
                  >
                    <motion.a
                      href={`https://letterboxd.com/film/${poster.slug}/`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${poster.title} (${poster.year}), rated ${poster.rating.toFixed(
                        2,
                      )} on Letterboxd`}
                      whileHover={reduceMotion ? undefined : { y: -7, scale: 1.025 }}
                      transition={{ type: "spring", stiffness: 260, damping: 22 }}
                      className="group relative block overflow-hidden rounded-[0.4rem] border border-on-media/15 bg-ink shadow-[0_55px_130px_-26px_rgba(0,0,0,0.9)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                    >
                      <Image
                        src={poster.src}
                        alt={`${poster.title} poster`}
                        width={600}
                        height={900}
                        priority={index === 2}
                        sizes="252px"
                        className="aspect-[2/3] h-auto w-full select-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                        draggable={false}
                      />
                      <div className="pointer-events-none absolute inset-0 media-scrim opacity-95" />

                      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-2">
                        <span className="rounded-full border border-on-media/20 bg-ink/55 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-[0.17em] text-on-media/75 backdrop-blur-md">
                          Top 250
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-on-media/25 bg-ink/65 px-1.5 py-0.5 font-mono text-[8px] leading-none tracking-[0.04em] text-on-media backdrop-blur-md">
                          <span aria-hidden="true" className="text-accent-bright">
                            ★
                          </span>
                          {poster.rating.toFixed(2)}
                        </span>
                      </div>

                      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-2.5">
                        <p className="font-display text-[16px] font-medium italic leading-[1.05] tracking-[-0.01em] text-on-media">
                          {poster.title}
                        </p>
                        <p className="mt-1 font-mono text-[7px] uppercase tracking-[0.13em] text-on-media/65">
                          {poster.year} · {poster.director}
                        </p>
                      </div>

                      <span className="pointer-events-none absolute inset-0 rounded-[0.4rem] ring-1 ring-inset ring-on-media/10" />
                    </motion.a>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute left-0 top-7 z-20 hidden sm:block sm:left-1 sm:top-14"
        >
          <div className="rounded-2xl border border-line bg-[var(--glass-bg)] px-3.5 py-3 shadow-[0_24px_70px_-35px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-accent">
              Highest rated
            </p>
            <p className="mt-1 flex items-baseline gap-1.5 font-sans text-2xl font-medium leading-none text-foreground">
              {centreFilm.rating.toFixed(2)}
              <span aria-hidden="true" className="text-sm text-accent">
                ★
              </span>
            </p>
            <p className="mt-1.5 max-w-[14rem] truncate font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
              {centreFilm.title}
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: 14 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute bottom-9 right-0 z-20 hidden sm:block sm:right-1 sm:bottom-14"
        >
          <div className="rounded-2xl border border-line bg-[var(--glass-bg)] px-3.5 py-3 text-right shadow-[0_24px_70px_-35px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-accent">
              Now showing
            </p>
            <p className="mt-1 font-display text-base font-medium italic leading-tight text-foreground">
              {supportingFilm.title}
            </p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.12em] text-faint">
              {supportingFilm.year} · dir. {supportingFilm.director}
            </p>
          </div>
        </motion.div>
      </div>

      <div className="mx-auto mt-1 flex w-fit flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
        <a
          href="https://letterboxd.com/films/by/rating/"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-accent-bright"
        >
          {TOP_FILMS.length} top-rated films · {yearRange}
          <span aria-hidden="true">↗</span>
        </a>
        <span aria-hidden="true" className="text-line-strong">
          /
        </span>
        <Link
          href={`/report/${SAMPLE_PROFILE.username}`}
          className="transition-colors hover:text-accent-bright"
        >
          Live specimen · @{SAMPLE_PROFILE.username} ↗
        </Link>
      </div>
    </div>
  );
}
