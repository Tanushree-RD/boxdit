"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { UsernameForm } from "./UsernameForm";
import { DepthFrame } from "./landing/DepthFrame";
import { getPoster } from "@/lib/landing/sample";

const HERO_POSTERS = [
  getPoster("in-the-mood-for-love"),
  getPoster("the-shawshank-redemption"),
  getPoster("parasite"),
];

const SMOOTH_EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Subtle scroll-linked 3D depth pitch across the integrated poster triptych.
  const stageRotateX = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const centerPosterY = useTransform(scrollYProgress, [0, 1], [0, -14]);
  const sidePosterY = useTransform(scrollYProgress, [0, 1], [0, 8]);

  const initial = reduceMotion ? false : { opacity: 0, y: 12 };
  const animate = { opacity: 1, y: 0 };

  return (
    <section ref={sectionRef} className="py-20 sm:py-28 lg:py-36">
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-12 items-end gap-x-6 gap-y-16 px-6 sm:px-10 lg:gap-x-8 lg:px-14">
        <div className="col-span-12 lg:col-span-7">
          <motion.p
            initial={initial}
            animate={animate}
            transition={{ duration: 0.65, ease: SMOOTH_EASE }}
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-faint sm:text-xs"
          >
            Letterboxd Profile Analysis
          </motion.p>

          <motion.h1
            initial={initial}
            animate={animate}
            transition={{ duration: 0.7, delay: 0.06, ease: SMOOTH_EASE }}
            className="mt-6 font-display text-[clamp(3.75rem,8vw,7.5rem)] font-light leading-[0.88] tracking-[-0.035em] text-foreground"
          >
            Your taste,
            <br />
            <span className="italic text-accent">examined.</span>
          </motion.h1>

          <motion.p
            initial={initial}
            animate={animate}
            transition={{ duration: 0.7, delay: 0.12, ease: SMOOTH_EASE }}
            className="mt-8 max-w-md text-base font-light leading-[1.65] text-muted sm:text-lg"
          >
            Compare ratings with friends you follow, pinpoint the film at the
            center of your diary, and see what your library leaves out.
          </motion.p>

          <motion.div
            initial={initial}
            animate={animate}
            transition={{ duration: 0.7, delay: 0.18, ease: SMOOTH_EASE }}
            className="mt-10 max-w-md"
          >
            <UsernameForm />
          </motion.div>
        </div>

        <motion.div
          initial={initial}
          animate={animate}
          transition={{ duration: 0.75, delay: 0.16, ease: SMOOTH_EASE }}
          className="col-span-12 [perspective:1200px] lg:col-span-5"
        >
          <div className="mb-4 flex items-center justify-between border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            <span>Canon reference</span>
            <span>Top rated</span>
          </div>

          <motion.div
            style={
              reduceMotion
                ? undefined
                : {
                    rotateX: stageRotateX,
                    transformStyle: "preserve-3d",
                  }
            }
            className="grid grid-cols-3 gap-3 sm:gap-4"
          >
            {HERO_POSTERS.map((poster, index) => {
              const isCenter = index === 1;
              return (
                <motion.div
                  key={poster.slug}
                  style={
                    reduceMotion
                      ? undefined
                      : { y: isCenter ? centerPosterY : sidePosterY }
                  }
                >
                  <a
                    href={`https://letterboxd.com/film/${poster.slug}/`}
                    target="_blank"
                    rel="noreferrer"
                    className="group block"
                  >
                    <DepthFrame maxTilt={5.5} hoverScale={1.02}>
                      <div className="relative aspect-[2/3] overflow-hidden rounded-[12px] border border-line bg-surface-base">
                        <Image
                          src={poster.src}
                          alt={`${poster.title} poster`}
                          fill
                          priority={isCenter}
                          sizes="(max-width: 1024px) 30vw, 170px"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                        />
                      </div>
                    </DepthFrame>
                    <p className="mt-2.5 truncate text-xs font-normal text-foreground">
                      {poster.title}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-faint">
                      {poster.year} · {poster.rating.toFixed(2)}
                    </p>
                  </a>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
