"use client";

export function CinematicBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Warm projection glow, top left */}
      <div
        className="animate-drift absolute -left-40 -top-56 h-[38rem] w-[38rem] rounded-full blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(232,181,111,0.13) 0%, rgba(232,181,111,0.04) 45%, transparent 70%)",
        }}
      />

      {/* Ember glow, right edge */}
      <div
        className="animate-drift absolute -right-52 top-1/3 h-[34rem] w-[34rem] rounded-full blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(217,141,106,0.10) 0%, rgba(217,141,106,0.03) 45%, transparent 70%)",
          animationDelay: "-6s",
        }}
      />

      {/* Faint cool counter-light, bottom */}
      <div
        className="absolute -bottom-64 left-1/3 h-[32rem] w-[52rem] rounded-full blur-[140px]"
        style={{
          background:
            "radial-gradient(ellipse, rgba(168,195,160,0.05) 0%, transparent 65%)",
        }}
      />

      {/* Architectural grid, fading downward */}
      <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_50%_0%,black_10%,transparent_72%)]" />

      {/* Ultra-faint archival film grain */}
      <div className="film-grain absolute inset-0 opacity-[0.55]" />

      {/* Edge vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 35%, transparent 35%, rgba(4,4,5,0.55) 100%)",
        }}
      />

      {/* Subtle top hairline */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </div>
  );
}
