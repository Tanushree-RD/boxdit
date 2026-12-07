"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { SignatureFilm as SignatureFilmData } from "@/lib/insights/types";

const smoothEase = [0.16, 1, 0.3, 1] as const;

function formatRating(value: number | null): string {
  return value === null ? "—" : `${value.toFixed(1)}★`;
}

export function SignatureFilm({ film }: { film: SignatureFilmData }) {
  return (
    <section aria-labelledby="map-heading">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
        <div>
          <span className="eyebrow eyebrow-dot eyebrow-accent">The Map</span>
          <h2
            id="map-heading"
            className="mt-3 font-display text-4xl font-light leading-none tracking-tight text-ivory sm:text-5xl"
          >
            The film at the center.
          </h2>
        </div>
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
          {film.sampleSize} enriched rated films
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:items-start lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.8, ease: smoothEase }}
          className="relative mx-auto w-full max-w-[18rem] lg:mx-0"
        >
          <div className="relative aspect-[2/3] overflow-hidden rounded-xl border border-line bg-white/[0.03]">
            {film.posterUrl ? (
              <Image
                src={film.posterUrl}
                alt={`${film.title} poster`}
                fill
                sizes="(max-width: 1024px) 70vw, 288px"
                unoptimized
                priority={false}
                className="object-cover"
              />
            ) : (
              <span className="flex h-full items-center justify-center px-6 text-center font-display text-lg italic leading-tight text-ivory/45">
                {film.title}
              </span>
            )}
          </div>

          <div className="absolute -bottom-4 -right-3 rounded-full border border-accent/25 bg-[#0b0c0e]/95 px-4 py-2 backdrop-blur-sm">
            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
              you
            </span>
            <span className="ml-2 font-display text-xl font-light text-ivory">
              {formatRating(film.userRating)}
            </span>
          </div>
        </motion.div>

        <div className="lg:pt-2">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-faint">
            {film.year ?? "Year unknown"}
            <span className="mx-2 text-line-strong">/</span>
            signature film
          </p>
          <h3 className="mt-2 font-display text-4xl font-light leading-[1.02] tracking-tight text-ivory sm:text-5xl">
            {film.title}
          </h3>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted">
            Of the {film.sampleSize} rated films we enriched across your
            library, this one sits closest to the center of your taste — and
            you already love it.
          </p>

          <ol className="mt-7 space-y-3">
            {film.reasons.map((reason, index) => (
              <li
                key={reason}
                className="flex gap-4 border-t border-line pt-3 first:border-t-0 first:pt-0"
              >
                <span className="mt-0.5 font-mono text-[9px] tracking-[0.14em] text-accent/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="text-sm leading-relaxed text-ivory/80">{reason}</p>
              </li>
            ))}
          </ol>

          <a
            href={`https://letterboxd.com/film/${film.slug}/`}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-faint transition-colors hover:border-accent/30 hover:text-accent-bright"
          >
            Open on Letterboxd ↗
          </a>
        </div>
      </div>
    </section>
  );
}
