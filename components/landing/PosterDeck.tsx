"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import { getPoster, SAMPLE_PROFILE } from "@/lib/landing/sample";

const fan = [
  {
    slug: "past-lives",
    x: -248,
    y: 34,
    z: -130,
    rotateY: 24,
    rotateZ: -7,
    scale: 0.74,
    width: 180,
    className: "hidden lg:flex",
  },
  {
    slug: "the-thing",
    x: -134,
    y: 10,
    z: -56,
    rotateY: 12,
    rotateZ: -3,
    scale: 0.88,
    width: 200,
    className: "",
  },
  {
    slug: "under-the-skin",
    x: 0,
    y: 0,
    z: 0,
    rotateY: 0,
    rotateZ: 0,
    scale: 1,
    width: 240,
    className: "",
  },
  {
    slug: "the-shining",
    x: 134,
    y: 14,
    z: -56,
    rotateY: -12,
    rotateZ: 3,
    scale: 0.88,
    width: 200,
    className: "",
  },
  {
    slug: "minari",
    x: 248,
    y: 38,
    z: -130,
    rotateY: -24,
    rotateZ: 7,
    scale: 0.74,
    width: 180,
    className: "hidden lg:flex",
  },
];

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
    rotateY.set(px * 11);
    rotateX.set(-py * 8);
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
        className="relative flex h-[360px] w-full items-center justify-center [perspective:1400px] sm:h-[480px] lg:h-[520px] xl:h-[560px]"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-[90px]" />

        <div className="relative h-[470px] w-[650px] shrink-0 scale-[0.52] sm:scale-[0.84] lg:scale-[0.78] xl:scale-100">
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
                    <div className="relative overflow-hidden rounded-[3px] border border-white/15 bg-[#0b0b0d] shadow-[0_50px_120px_-24px_rgba(0,0,0,0.95)]">
                      <Image
                        src={poster.src}
                        alt={`${poster.title} poster`}
                        width={600}
                        height={900}
                        priority={index === 2}
                        sizes="(max-width: 640px) 40vw, 240px"
                        className="h-auto w-full select-none object-cover"
                        draggable={false}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-white/[0.04]" />
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </motion.div>
        </div>

        <div className="pointer-events-none absolute left-0 top-8 z-20 sm:left-2 sm:top-14">
          <div className="rounded-2xl border border-white/10 bg-white/[0.055] px-3.5 py-2.5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/55">
              Twin match
            </p>
            <p className="mt-1 font-sans text-2xl font-medium leading-none text-accent-bright">
              {SAMPLE_PROFILE.twin.alignment}%
            </p>
            <p className="mt-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-white/50">
              {SAMPLE_PROFILE.twin.sharedRatings} shared ratings
            </p>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-9 right-0 z-20 hidden sm:block sm:bottom-16 sm:right-2">
          <div className="rounded-2xl border border-white/10 bg-white/[0.055] px-3.5 py-2.5 text-right shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl">
            <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-white/55">
              Signature film
            </p>
            <p className="mt-1 font-sans text-base font-medium leading-tight text-ivory">
              {SAMPLE_PROFILE.signature.title}
            </p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white/50">
              {SAMPLE_PROFILE.signature.year} · {SAMPLE_PROFILE.signature.rating.toFixed(1)} / 5
            </p>
          </div>
        </div>
      </div>

      <Link
        href={`/report/${SAMPLE_PROFILE.username}`}
        className="mx-auto mt-1 flex w-fit items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-faint transition-colors hover:text-accent-bright"
      >
        Live specimen · @{SAMPLE_PROFILE.username}
        <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}
