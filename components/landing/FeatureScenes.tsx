"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { UsernameForm } from "@/components/UsernameForm";
import { SAMPLE_PROFILE, getPoster } from "@/lib/landing/sample";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

function MirrorVisual() {
  return (
    <div className="relative mx-auto flex h-[380px] w-full max-w-xl items-center justify-center [perspective:1200px] sm:h-[460px]">
      <div className="pointer-events-none absolute h-56 w-56 rounded-full bg-accent/15 blur-[90px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-px w-52 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <div className="relative z-10 w-[190px] -translate-x-2 rounded-[1.4rem] border border-white/10 bg-white/[0.045] p-4 shadow-[0_35px_90px_-35px_rgba(0,0,0,0.95)] backdrop-blur-xl [transform:rotateY(14deg)_rotateZ(-4deg)] sm:-translate-x-8 sm:w-[240px]">
        <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-white/55">
          <span>You</span>
          <span>@{SAMPLE_PROFILE.username}</span>
        </div>
        <div className="mt-7 flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-white/15 to-transparent font-sans text-4xl font-medium text-ivory">
          D
        </div>
        <p className="mt-7 font-sans text-xl font-medium leading-none text-ivory">
          {SAMPLE_PROFILE.filmCount.toLocaleString("en-US")} films
        </p>
        <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-white/45">
          On the sheet
        </p>
      </div>

      <div className="relative z-20 -ml-10 w-[190px] translate-y-5 rounded-[1.4rem] border border-accent/25 bg-[#120b08]/85 p-4 shadow-[0_35px_90px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl [transform:rotateY(-12deg)_rotateZ(4deg)] sm:w-[240px]">
        <div className="flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.16em] text-accent/70">
          <span>Twin</span>
          <span>@{SAMPLE_PROFILE.twin.username}</span>
        </div>
        <div className="mt-7 flex h-24 w-24 items-center justify-center rounded-full border border-accent/25 bg-gradient-to-br from-accent/25 to-transparent font-sans text-4xl font-medium text-accent-bright">
          C
        </div>
        <p className="mt-7 font-sans text-xl font-medium leading-none text-ivory">
          {SAMPLE_PROFILE.twin.alignment}% overlap
        </p>
        <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-white/45">
          {SAMPLE_PROFILE.twin.sharedRatings} shared ratings
        </p>
      </div>

      <div className="absolute left-1/2 top-1/2 z-30 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-accent/40 bg-[#0b0908]/90 shadow-[0_0_60px_-10px_var(--glow)] backdrop-blur-xl">
        <span className="font-sans text-2xl font-medium leading-none text-accent-bright">
          {SAMPLE_PROFILE.twin.alignment}%
        </span>
        <span className="mt-1 font-mono text-[7px] uppercase tracking-[0.14em] text-white/55">
          Match
        </span>
      </div>
    </div>
  );
}

function MapVisual() {
  const poster = getPoster("under-the-skin");

  return (
    <div className="relative mx-auto flex h-[400px] w-full max-w-xl items-center justify-center [perspective:1200px] sm:h-[460px] lg:h-[500px]">
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-accent/20 blur-[100px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.06] sm:h-[420px] sm:w-[420px]" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[270px] w-[270px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10 sm:h-[330px] sm:w-[330px]" />

      <div className="relative w-[250px] transition-transform duration-700 [transform:rotateY(-10deg)_rotateZ(-2deg)] hover:[transform:rotateY(-4deg)_rotateZ(0deg)_scale(1.02)] sm:w-[300px]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[4px] border border-white/15 bg-[#0b0b0d] shadow-[0_50px_120px_-25px_rgba(0,0,0,0.95)]">
          <Image
            src={poster.src}
            alt={`${poster.title} poster`}
            fill
            sizes="(max-width: 640px) 64vw, 300px"
            className="object-cover object-top"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-white/[0.06]" />
          <div className="absolute inset-x-0 bottom-0 p-4">
            <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-accent-bright">
              Signature film
            </p>
            <p className="mt-1 font-sans text-xl font-medium leading-tight text-ivory">
              {poster.title}
            </p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white/55">
              {poster.year} · {SAMPLE_PROFILE.signature.rating.toFixed(1)} / 5
            </p>
          </div>
        </div>
      </div>

      <div className="absolute right-0 top-2 z-20 max-w-[172px] rounded-2xl border border-white/10 bg-white/[0.055] p-3.5 shadow-[0_25px_70px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:right-2 sm:top-6">
        <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-accent-bright">
          Blind spot
        </p>
        <p className="mt-1.5 font-sans text-sm font-medium leading-tight text-ivory">
          {SAMPLE_PROFILE.blindSpot.name}
        </p>
        <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white/55">
          {SAMPLE_PROFILE.blindSpot.kind}
        </p>
      </div>

      <div className="absolute bottom-1 left-0 z-20 rounded-full border border-white/10 bg-white/[0.055] px-3 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-white/55 backdrop-blur-xl sm:bottom-4 sm:left-2">
        {SAMPLE_PROFILE.blindSpot.sample}
      </div>
    </div>
  );
}

function SheetVisual() {
  return (
    <div className="relative mx-auto flex h-[460px] w-full max-w-xl items-center justify-center [perspective:1200px] sm:h-[540px]">
      <div className="pointer-events-none absolute h-64 w-64 rounded-full bg-accent/20 blur-[100px]" />

      <div className="relative w-[250px] overflow-hidden rounded-[1.2rem] border border-white/15 bg-[#0b0b0d] p-2 shadow-[0_50px_120px_-25px_rgba(0,0,0,0.95)] transition-transform duration-700 [transform:rotateY(10deg)_rotateZ(2deg)] hover:[transform:rotateY(4deg)_rotateZ(0)_scale(1.02)] sm:w-[285px]">
        <Image
          src={SAMPLE_PROFILE.shareImage}
          alt="The live 9:16 share card for @da7e"
          width={720}
          height={1280}
          sizes="(max-width: 640px) 58vw, 285px"
          className="h-auto w-full rounded-[0.85rem]"
        />
      </div>

      <div className="absolute bottom-6 right-0 z-20 rounded-full border border-white/10 bg-white/[0.055] px-3.5 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-white/50 backdrop-blur-xl sm:right-6">
        1080 × 1920 · PNG
      </div>
    </div>
  );
}

interface SceneProps {
  id: string;
  index: string;
  label: string;
  title: string;
  copy: string;
  href: string;
  linkLabel: string;
  reverse?: boolean;
  visual: React.ReactNode;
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
      className="relative scroll-mt-28 border-t border-white/[0.06] px-5 py-20 sm:px-8 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={reduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className={reverse ? "lg:order-2" : ""}
        >
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/55">
            <span className="text-accent">{index}</span>
            <span className="px-1.5 text-white/25">/</span>
            {label}
          </span>
          <h2 className="mt-4 max-w-lg text-[clamp(2.6rem,5vw,4.8rem)] font-medium leading-[0.9] tracking-[-0.055em] text-ivory">
            {title}
          </h2>
          <p className="mt-5 max-w-sm text-base leading-relaxed text-muted">
            {copy}
          </p>
          <Link
            href={href}
            className="group mt-7 inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-accent-bright"
          >
            {linkLabel}
            <span className="transition-transform duration-300 group-hover:translate-x-1">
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
        title="Find your double."
        copy="We compare the films you've both rated and name the closest match."
        href={`/report/${SAMPLE_PROFILE.username}`}
        linkLabel="See the live mirror"
        visual={<MirrorVisual />}
      />
      <Scene
        id="map"
        index="02"
        label="The Map"
        title="Read the map."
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
        title="Take it with you."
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
    <section
      id="start"
      className="relative overflow-hidden border-t border-white/[0.06] px-5 py-24 sm:px-8 sm:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[110px]" />

      <motion.div
        initial={reduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={fadeUp}
        className="relative mx-auto max-w-3xl text-center"
      >
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/55">
          Your turn
        </span>
        <h2 className="mt-4 text-[clamp(2.8rem,6vw,5.4rem)] font-medium leading-[0.9] tracking-[-0.055em] text-ivory">
          See your own.
        </h2>
        <p className="mt-5 text-base text-muted">
          Public profile in. Mirror, map and sheet out.
        </p>
        <div className="mx-auto mt-8 max-w-xl text-left">
          <UsernameForm formId="start" />
        </div>
      </motion.div>
    </section>
  );
}
