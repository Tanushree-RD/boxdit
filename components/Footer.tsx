import Link from "next/link";

const links = [
  ["Mirror", "#mirror"],
  ["Map", "#map"],
  ["Sheet", "#sheet"],
  ["Live specimen", "/report/da7e"],
  ["Letterboxd", "https://letterboxd.com"],
];

export function Footer() {
  return (
    <footer className="relative z-10 px-5 pb-8 pt-14 sm:px-8">
      <div className="mx-auto w-full max-w-7xl border-t border-white/[0.06] pt-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Link href="/" className="flex w-fit items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-accent/35 bg-accent/10 font-sans text-sm font-semibold text-accent-bright">
                B
              </span>
              <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.34em] text-ivory">
                Boxdit
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              The Mirror &amp; The Map for your Letterboxd.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/60">
            {links.map(([label, href]) => {
              const external = href.startsWith("http");
              return (
                <a
                  key={label}
                  href={href}
                  {...(external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="w-fit transition-colors hover:text-ivory"
                >
                  {label}
                  {external ? " ↗" : ""}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.05] pt-5 font-mono text-[8px] uppercase tracking-[0.16em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Boxdit</p>
          <p>Independent · Not affiliated with Letterboxd · Data belongs to its owners</p>
        </div>
      </div>
    </footer>
  );
}
