import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-12 items-center gap-x-6 gap-y-4 px-6 sm:px-10 lg:gap-x-8 lg:px-14">
        <div className="col-span-12 sm:col-span-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">
            © {new Date().getFullYear()} Boxdit · Independent film analysis ·
            Not affiliated with Letterboxd
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="col-span-12 flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.16em] text-muted sm:col-span-5 sm:justify-end"
        >
          <Link
            href="/report/da7e"
            className="transition-colors duration-300 hover:text-foreground"
          >
            Specimen
          </Link>
          <a
            href="https://letterboxd.com/films/by/rating/"
            target="_blank"
            rel="noreferrer"
            className="transition-colors duration-300 hover:text-foreground"
          >
            Letterboxd ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
