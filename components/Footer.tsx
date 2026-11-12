import Link from "next/link";

export function Footer() {
  return (
    <footer className="relative z-10 px-5 pb-8 sm:px-8">
      <div className="mx-auto w-full max-w-7xl">
        {/* Closing CTA */}
        <div className="surface-card relative overflow-hidden rounded-[2rem] px-6 py-10 sm:px-10 sm:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-32 h-80 w-80 rounded-full blur-[90px]"
            style={{
              background:
                "radial-gradient(circle, rgba(232,181,111,0.20) 0%, transparent 68%)",
            }}
          />
          <div className="dot-grid pointer-events-none absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_at_80%_20%,black,transparent_65%)]" />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="eyebrow eyebrow-dot eyebrow-accent">
                The archives are open
              </span>
              <h2 className="mt-5 max-w-2xl text-balance font-display text-3xl font-light leading-[1.02] tracking-tight text-ivory sm:text-5xl">
                Your films already say something{" "}
                <span className="text-gradient-warm italic">about you.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                Turn a public Letterboxd profile into a cinematic dossier in
                seconds. No account, no clutter, just the shape of your taste.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#launch"
                className="btn-editorial btn-editorial-primary h-11 px-6 text-[10px] tracking-[0.18em]"
              >
                Create your dossier
                <span aria-hidden="true">→</span>
              </a>
              <Link
                href="/report/karsten"
                className="btn-editorial btn-editorial-ghost h-11 px-5 text-[10px] tracking-[0.16em]"
              >
                View a specimen
              </Link>
            </div>
          </div>
        </div>

        {/* Footer nav */}
        <div className="mt-14 grid gap-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent/30 bg-gradient-to-br from-accent/25 via-accent/10 to-transparent font-display text-lg italic text-accent-bright">
                B
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-ivory">
                Boxdit
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              A quiet, rigorous lens on cinematic taste. Built for people who
              take films personally.
            </p>
            <p className="mt-5 font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
              Independent · Not affiliated with Letterboxd
            </p>
          </div>

          <nav className="flex flex-col gap-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
              Explore
            </span>
            {[
              ["Capabilities", "#features"],
              ["Specimen", "#showcase"],
              ["Methodology", "#how-it-works"],
              ["Create a dossier", "#launch"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="w-fit text-sm text-muted transition-colors hover:text-ivory"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
              Elsewhere
            </span>
            <a
              href="https://letterboxd.com"
              target="_blank"
              rel="noreferrer"
              className="w-fit text-sm text-muted transition-colors hover:text-ivory"
            >
              Letterboxd ↗
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="w-fit text-sm text-muted transition-colors hover:text-ivory"
            >
              Source ↗
            </a>
            <span className="mt-2 inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-faint">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-sage" />
              Archive live
            </span>
          </div>
        </div>

        {/* Colophon */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
            © {new Date().getFullYear()} Boxdit. Data belongs to its owners.
          </p>
          <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
            Designed like a film journal · Built with restraint
          </p>
        </div>
      </div>
    </footer>
  );
}
