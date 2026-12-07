"use client";

export function CinematicBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Neutral darkroom vignette, no colored light leaks */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 55% at 50% -8%, rgba(246,241,231,0.045) 0%, rgba(246,241,231,0.012) 40%, transparent 72%)",
        }}
      />

      {/* Faint contact-sheet rule, aligned to the page edges */}
      <div
        className="absolute inset-y-0 left-[8%] right-[8%] hidden border-x border-white/[0.025] lg:block"
      />

      {/* Film grain */}
      <div className="film-grain absolute inset-0 opacity-70" />

      {/* Bottom falloff */}
      <div
        className="absolute inset-x-0 bottom-0 h-64"
        style={{
          background: "linear-gradient(180deg, transparent 0%, #060607 100%)",
        }}
      />
    </div>
  );
}
