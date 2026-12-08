"use client";

import { useEffect, useRef } from "react";

interface Mote {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speed: number;
  phase: number;
}

export function Atmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    const motes: Mote[] = [];

    const seed = () => {
      motes.length = 0;
      const count = Math.max(24, Math.min(70, Math.round(width / 26)));
      for (let index = 0; index < count; index += 1) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 0.4 + Math.random() * 1.6,
          alpha: 0.08 + Math.random() * 0.3,
          speed: 0.08 + Math.random() * 0.35,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (reduceMotion) draw(0);
    };

    const draw = (time: number) => {
      if (!running) {
        frame = 0;
        return;
      }
      context.clearRect(0, 0, width, height);
      const isLight =
        document.documentElement.dataset.theme === "light";

      for (const mote of motes) {
        if (!reduceMotion) {
          mote.y -= mote.speed;
          mote.x += Math.sin(time * 0.00018 + mote.phase) * 0.08;
          if (mote.y < -6) {
            mote.y = height + 6;
            mote.x = Math.random() * width;
          }
          if (mote.x < -6) mote.x = width + 6;
          if (mote.x > width + 6) mote.x = -6;
        }

        context.beginPath();
        context.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
        context.fillStyle = isLight
          ? `rgba(60, 42, 24, ${mote.alpha * 0.42})`
          : `rgba(255, 221, 201, ${mote.alpha})`;
        context.fill();
      }

      if (!reduceMotion) frame = window.requestAnimationFrame(draw);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(frame);
        frame = 0;
      } else {
        running = true;
        if (!reduceMotion && !frame) {
          frame = window.requestAnimationFrame(draw);
        }
      }
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    document.addEventListener("visibilitychange", handleVisibility);
    resize();

    if (!reduceMotion && !document.hidden) {
      frame = window.requestAnimationFrame(draw);
    }

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="landing-glow" />
      <div className="landing-beam" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 70% 8%, var(--glow) 0%, transparent 65%), radial-gradient(ellipse 55% 40% at 18% 35%, rgba(120,150,190,0.06) 0%, transparent 70%)",
        }}
      />
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full opacity-80"
      />
      <div className="film-grain absolute inset-0 opacity-60" />
      <div
        className="absolute inset-x-0 bottom-0 h-72"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, var(--background) 100%)",
        }}
      />
    </div>
  );
}
