"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { UsernameForm } from "@/components/UsernameForm";
import { SAMPLE_PROFILE, getPoster } from "@/lib/landing/sample";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

function MirrorVisual() {
  return (
    <div className="relative mx-auto flex h-[390px] w-full max-w-xl items-center justify-center [perspective:1200px] sm:h-[470px]">
      <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-accent/15 blur-[90px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-px w-56 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="relative z-10 w-[180px] -translate-x-1 rounded-[1.4rem] border border-line bg-surface-raised/75 p-4 shadow-[0_35px_90px_-35px_rgba(0,0,0,0.55)] backdrop-blur-xl [transform:rotateY(14deg)_rotateZ(-4deg)] sm:-translate-x-4 sm:w-[236px]">
        <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
          <span className="text-accent">You</span>
          <span>@{SAMPLE_PROFILE.username}</span>
        </div>
        <div className="mt-7 flex h-20 w-20 items-center justify-center rounded-full border border-line bg-gradient-to-br from-foreground/12 to-transparent font-display text-4xl font-medium text-foreground sm:h-24 sm:w-24">
          D
        </div>
        <p className="mt-7 font-sans text-xl font-medium leading-none text-foreground">
          {SAMPLE_PROFILE.filmCount.toLocaleString("en-US")} films
        </p>
        <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
          On the sheet
        </p>
        <div className="mt-5 flex items-center gap-1">
          {[0, 1, 2, 3, 4].map((index) => (
            <span
              key={index}
              className={`h-1 flex-1 rounded-full ${
                index < 4 ? "bg-accent/55" : "bg-line"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="relative z-20 ml-2 w-[180px] translate-y-5 rounded-[1.4rem] border border-accent/30 bg-surface-base/85 p-4 shadow-[0_35px_90px_-30px_rgba(0,0,0,0.55)] backdrop-blur-xl [transform:rotateY(-12deg)_rotateZ(4deg)] sm:ml-4 sm:w-[236px]">
        <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-accent">
          <span>Twin</span>
          <span className="truncate">@{SAMPLE_PROFILE.twin.username}</span>
        </div>
        <div className="ml-auto mt-7 flex h-20 w-20 items-center justify-center rounded-full border border-accent/30 bg-gradient-to-br from-accent/25 to-transparent font-display text-4xl font-medium text-accent-bright sm:h-24 sm:w-24">
          C
        </div>
        <p className="mt-7 font-sans text-xl font-medium leading-none text-foreground">
          {SAMPLE_PROFILE.twin.alignment}% overlap
        </p>
        <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
          {SAMPLE_PROFILE.twin.sharedRatings} shared ratings
        </p>
        <div className="mt-5 flex items-center gap-1">
          {[0, 1, 2, 3, 4].map((index) => (
            <span
              key={index}
              className={`h-1 flex-1 rounded-full ${
                index < 4 ? "bg-accent" : "bg-accent/20"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="absolute left-1/2 top-1/2 z-30 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-accent/40 bg-background/90 shadow-[0_0_60px_-10px_var(--glow)] backdrop-blur-xl sm:h-28 sm:w-28">
        <span className="font-sans text-xl font-medium leading-none text-accent-bright sm:text-2xl">
          {SAMPLE_PROFILE.twin.alignment}%
        </span>
        <span className="mt-1 font-mono text-[7px] uppercase tracking-[0.14em] text-faint">
          Match
        </span>
      </div>
    </div>
  );
}

function MapVisual() {
  const poster = getPoster("under-the-skin");

  return (
    <div className="relative mx-auto flex h-[410px] w-full max-w-xl items-center justify-center [perspective:1200px] sm:h-[480px] lg:h-[510px]">
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-accent/20 blur-[100px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line/70 sm:h-[420px] sm:w-[420px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/15 sm:h-[330px] sm:w-[330px]" />

      <div className="relative w-[252px] transition-transform duration-700 [transform:rotateY(-10deg)_rotateZ(-2deg)] hover:[transform:rotateY(-4deg)_rotateZ(0deg)_scale(1.02)] sm:w-[300px]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[0.6rem] border border-line bg-ink shadow-[0_50px_120px_-25px_rgba(0,0,0,0.65)]">
          <Image
            src={poster.src}
            alt={`${poster.title} poster`}
            fill
            sizes="(max-width: 640px) 64vw, 300px"
            className="object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 media-scrim" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-accent-bright">
              Signature film
            </p>
            <p className="mt-1 font-display text-2xl font-medium italic leading-tight text-on-media">
              {poster.title}
            </p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-on-media/60">
              {poster.year} · {SAMPLE_PROFILE.signature.rating.toFixed(1)} / 5
            </p>
          </div>
          <div className="absolute right-2 top-2 rounded-full border border-on-media/25 bg-ink/65 px-2 py-1 font-mono text-[8px] leading-none text-on-media backdrop-blur-md">
            ★ {SAMPLE_PROFILE.signature.rating.toFixed(1)}
          </div>
        </div>
      </div>

      <div className="absolute right-0 top-2 z-20 max-w-[178px] rounded-2xl border border-line bg-[var(--glass-bg)] p-3.5 shadow-[0_25px_70px_-30px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:right-2 sm:top-6">
        <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-accent">
          Blind spot
        </p>
        <p className="mt-1.5 font-sans text-sm font-medium leading-tight text-foreground">
          {SAMPLE_PROFILE.blindSpot.name}
        </p>
        <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-faint">
          {SAMPLE_PROFILE.blindSpot.kind}
        </p>
      </div>

      <div className="absolute bottom-1 left-0 z-20 rounded-full border border-line bg-[var(--glass-bg)] px-3 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-faint backdrop-blur-xl sm:bottom-4 sm:left-2">
        {SAMPLE_PROFILE.blindSpot.sample}
      </div>
    </div>
  );
}

function SheetVisual() {
  return (
    <div className="relative mx-auto flex h-[460px] w-full max-w-xl items-center justify-center [perspective:1200px] sm:h-[540px]">
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-accent/20 blur-[100px]" />

      <div className="absolute h-[330px] w-[188px] -rotate-6 rounded-[1.2rem] border border-accent/30 bg-accent/10 sm:h-[390px] sm:w-[225px]" />

      <div className="relative w-[250px] overflow-hidden rounded-[1.2rem] border border-line bg-surface-base p-2 shadow-[0_50px_120px_-25px_rgba(0,0,0,0.55)] transition-transform duration-700 [transform:rotateY(10deg)_rotateZ(2deg)] hover:[transform:rotateY(4deg)_rotateZ(0)_scale(1.02)] sm:w-[285px]">
        <Image
          src={SAMPLE_PROFILE.shareImage}
          alt={`The live 9:16 share card for @${SAMPLE_PROFILE.username}`}
          width={720}
          height={1280}
          sizes="(max-width: 640px) 58vw, 285px"
          className="h-auto w-full rounded-[0.85rem]"
        />
      </div>

      <div className="absolute bottom-6 right-0 z-20 rounded-full border border-line bg-[var(--glass-bg)] px-3.5 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-faint backdrop-blur-xl sm:right-6">
        1080 × 1920 · PNG
      </div>
    </div>
  );
}

interface SceneProps {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  copy: string;
  href: string;
  linkLabel: string;
  reverse?: boolean;
  visual: ReactNode;
}

function Scene({
  id,
  index,
  label,
  title,
  copy,
  href,
  linkLabel,
  reverse,
  visual,
}: SceneProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id={id}
      className="relative scroll-mt-28 border-t border-line px-5 py-20 sm:px-8 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className={reverse ? "lg:order-2" : ""}
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
            <span className="text-accent">{index}</span>
            <span className="px-1.5 text-foreground/25">/</span>
            {label}
          </span>
          <h2 className="mt-4 max-w-lg text-[clamp(2.7rem,5vw,4.9rem)] font-medium leading-[0.9] tracking-[-0.055em] text-foreground">
            {title}
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
            {copy}
          </p>
          <Link
            href={href}
            className="group mt-7 inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.18em] text-foreground transition-colors duration-300 hover:border-accent/40 hover:bg-accent/[0.06]"
          >
            {linkLabel}
            <span
              aria-hidden="true"
              className="text-accent transition-transform duration-300 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </Link>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className={reverse ? "lg:order-1" : ""}
        >
          {visual}
        </motion.div>
      </div>
    </section>
  );
}

export function FeatureScenes() {
  return (
    <>
      <Scene
        id="mirror"
        index="01"
        label="The Mirror"
        title={
          <>
            Find your{" "}
            <span className="font-display font-light italic tracking-[-0.03em] text-accent">
              double.
            </span>
          </>
        }
        copy="We compare the films you've both rated and name the closest match."
        href={`/report/${SAMPLE_PROFILE.username}`}
        linkLabel="See the live mirror"
        visual={<MirrorVisual />}
      />
      <Scene
        id="map"
        index="02"
        label="The Map"
        title={
          <>
            Read the{" "}
            <span className="font-display font-light italic tracking-[-0.03em] text-accent">
              map.
            </span>
          </>
        }
        copy="Your signature film, and the gaps hiding in your library."
        href={`/report/${SAMPLE_PROFILE.username}`}
        linkLabel="See the live map"
        reverse
        visual={<MapVisual />}
      />
      <Scene
        id="sheet"
        index="03"
        label="The Sheet"
        title={
          <>
            Take it{" "}
            <span className="font-display font-light italic tracking-[-0.03em] text-accent">
              with you.
            </span>
          </>
        }
        copy="A 9:16 card with the verdict, twin, signature and blind spot."
        href={`/report/${SAMPLE_PROFILE.username}`}
        linkLabel="See the live sheet"
        visual={<SheetVisual />}
      />
    </>
  );
}

export function FinalCta() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="start" className="relative px-5 pb-24 pt-4 sm:px-8 sm:pb-32 sm:pt-6">
      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-line bg-surface-base/70 px-6 py-16 text-center shadow-[0_40px_100px_-55px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:px-12 sm:py-20"
      >
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-30" />
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/12 blur-[100px]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />

        <div className="relative">
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
            Your turn <span className="px-1.5 text-foreground/25">/</span> 30-second scan
          </span>
          <h2 className="mt-4 text-[clamp(2.9rem,6vw,5.6rem)] font-medium leading-[0.9] tracking-[-0.055em] text-foreground">
            See your{" "}
            <span className="font-display font-light italic tracking-[-0.03em] text-accent">
              own.
            </span>
          </h2>
          <p className="mt-5 text-base text-muted">
            Public profile in. Mirror, map and sheet out.
          </p>
          <div className="mx-auto mt-8 max-w-md text-left">
            <UsernameForm formId="start" />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
            <span>No sign-in</span>
            <span className="h-1 w-1 rounded-full bg-accent/60" />
            <span>Public profiles only</span>
            <span className="h-1 w-1 rounded-full bg-accent/60" />
            <span>Nothing stored</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
