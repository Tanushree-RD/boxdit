import Link from "next/link";

const productLinks = [
  ["The Mirror", "#mirror"],
  ["The Map", "#map"],
  ["The Sheet", "#sheet"],
];

const elsewhereLinks = [
  ["Live specimen", "/report/da7e"],
  ["Top rated films", "https://letterboxd.com/films/by/rating/"],
  ["Letterboxd", "https://letterboxd.com"],
];

export function Footer() {
  return (
    <footer className="relative z-10 px-5 pb-8 pt-10 sm:px-8">
      <div className="mx-auto w-full max-w-7xl border-t border-line pt-10">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Link href="/" className="flex w-fit items-center gap-2.5">
              <span className="relative flex h-9 w-9 items-center justify-center rounded-[0.6rem] border border-foreground/10 bg-foreground font-display text-lg italic text-background">
                B
                <span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-accent" />
              </span>
              <span className="flex flex-col">
                <span className="text-[12px] font-semibold uppercase leading-none tracking-[0.3em] text-foreground">
                  Boxdit
                </span>
                <span className="mt-1 font-mono text-[7px] uppercase tracking-[0.2em] text-faint">
                  Film analysis
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              The Mirror &amp; The Map for your Letterboxd. Built for people who
              take the canon personally.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                The sheet
              </p>
              <nav className="mt-4 flex flex-col gap-2.5 text-sm text-muted">
                {productLinks.map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className="w-fit transition-colors hover:text-foreground"
                  >
                    {label}
                  </a>
                ))}
              </nav>
            </div>

            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
                Elsewhere
              </p>
              <nav className="mt-4 flex flex-col gap-2.5 text-sm text-muted">
                {elsewhereLinks.map(([label, href]) => {
                  const external = href.startsWith("http");
                  return (
                    <a
                      key={label}
                      href={href}
                      {...(external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="w-fit transition-colors hover:text-foreground"
                    >
                      {label}
                      {external ? " ↗" : ""}
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>

        <div className="mt-12 overflow-hidden border-t border-line pt-6">
          <p
            aria-hidden="true"
            className="select-none whitespace-nowrap font-display text-[clamp(4.5rem,15vw,12rem)] font-light leading-[0.68] tracking-[-0.045em] text-foreground/[0.07]"
          >
            Boxdit
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-line pt-5 font-mono text-[8px] uppercase tracking-[0.16em] text-faint sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Boxdit</p>
          <p>Independent · Not affiliated with Letterboxd · Posters via Letterboxd</p>
        </div>
      </div>
    </footer>
  );
}
