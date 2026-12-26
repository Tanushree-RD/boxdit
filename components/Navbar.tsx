"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto grid w-full max-w-[1360px] grid-cols-12 items-center gap-x-6 px-6 py-5 sm:px-10 lg:gap-x-8 lg:px-14">
        <div className="col-span-6 sm:col-span-4">
          <Link
            href="/"
            className="inline-block font-mono text-xs font-medium uppercase tracking-[0.22em] text-foreground transition-opacity duration-300 hover:opacity-75"
          >
            Boxdit
          </Link>
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center justify-center gap-8 sm:col-span-4 sm:flex"
        >
          <a
            href="#overview"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-foreground"
          >
            Overview
          </a>
          <Link
            href="/report/da7e"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-foreground"
          >
            Specimen
          </Link>
        </nav>

        <div className="col-span-6 flex items-center justify-end gap-5 sm:col-span-4">
          <Link
            href="/report/da7e"
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted transition-colors duration-300 hover:text-foreground sm:hidden"
          >
            Specimen
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
