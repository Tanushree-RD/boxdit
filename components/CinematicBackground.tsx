"use client";

export function CinematicBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 select-none overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 90% 55% at 50% -8%, var(--body-glow) 0%, transparent 72%), radial-gradient(ellipse 55% 40% at 92% 2%, color-mix(in srgb, var(--accent) 10%, transparent) 0%, transparent 68%)",
        }}
      />

      {/* Faint contact-sheet rule, aligned to the page container edges */}
      <div className="absolute inset-0 mx-auto hidden h-full w-full max-w-6xl px-5 sm:px-8 lg:block">
        <div className="h-full w-full border-x border-line/45" />
      </div>

      {/* Film grain */}
      <div className="film-grain absolute inset-0 opacity-70" />

      {/* Bottom falloff */}
      <div
        className="absolute inset-x-0 bottom-0 h-64"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, var(--background) 100%)",
        }}
      />
    </div>
  );
}
