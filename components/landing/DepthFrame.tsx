"use client";

import { useRef, type ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface DepthFrameProps {
  children: ReactNode;
  className?: string;
  /** Maximum tilt in degrees along X and Y axes. Kept subtle by default. */
  maxTilt?: number;
  /** Maximum scale on pointer hover (capped cleanly at 1.02). */
  hoverScale?: number;
}

const SPRING_CONFIG = { stiffness: 190, damping: 26, mass: 0.5 };

/**
 * Restrained 3D tilt surface with a subtle light sheen for editorial frames
 * and unified cards. Respects reduced-motion and ignores coarse touch pointers.
 */
export function DepthFrame({
  children,
  className = "",
  maxTilt = 4,
  hoverScale = 1.015,
}: DepthFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawGlowX = useMotionValue(50);
  const rawGlowY = useMotionValue(50);
  const rawSheenOpacity = useMotionValue(0);
  const rawScale = useMotionValue(1);

  const rotateX = useSpring(rawX, SPRING_CONFIG);
  const rotateY = useSpring(rawY, SPRING_CONFIG);
  const glowX = useSpring(rawGlowX, SPRING_CONFIG);
  const glowY = useSpring(rawGlowY, SPRING_CONFIG);
  const sheenOpacity = useSpring(rawSheenOpacity, SPRING_CONFIG);
  const scale = useSpring(rawScale, SPRING_CONFIG);

  const sheenBackground = useMotionTemplate`radial-gradient(320px circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.2), transparent 70%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawY.set((px - 0.5) * maxTilt * 2);
    rawX.set(-(py - 0.5) * maxTilt * 2);
    rawGlowX.set(px * 100);
    rawGlowY.set(py * 100);
    rawSheenOpacity.set(1);
    rawScale.set(Math.min(hoverScale, 1.02));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
    rawSheenOpacity.set(0);
    rawScale.set(1);
  };

  return (
    <div className="h-full [perspective:1100px]">
      <motion.div
        ref={frameRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          reduceMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                scale,
                transformStyle: "preserve-3d",
              }
        }
        className={`relative will-change-transform ${className}`}
      >
        {children}

        {!reduceMotion && (
          <motion.div
            aria-hidden="true"
            style={{
              opacity: sheenOpacity,
              background: sheenBackground,
            }}
            className="pointer-events-none absolute inset-0 rounded-[12px]"
          />
        )}
      </motion.div>
    </div>
  );
}
