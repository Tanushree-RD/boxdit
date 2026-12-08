"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { label: "Mirror", href: "#mirror" },
  { label: "Map", href: "#map" },
  { label: "Sheet", href: "#sheet" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
    >
      <div
        className={`mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 rounded-full border px-3 transition-all duration-500 sm:px-4 ${
          scrolled || open
            ? "border-white/10 bg-[#09090a]/80 shadow-[0_24px_70px_-35px_rgba(0,0,0,0.95)] backdrop-blur-2xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex items-center gap-2.5"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-accent/40 bg-accent/10">
            <span className="absolute inset-0 rounded-full bg-accent/25 blur-md" />
            <span className="relative font-sans text-sm font-semibold text-accent-bright">
              B
            </span>
          </span>
          <span className="font-sans text-[12px] font-semibold uppercase tracking-[0.34em] text-ivory">
            Boxdit
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full px-4 py-2 text-[12px] text-muted transition-colors duration-300 hover:bg-white/[0.05] hover:text-ivory"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#launch"
            className="btn-editorial btn-editorial-primary hidden h-9 px-4 text-[9px] tracking-[0.18em] sm:inline-flex"
          >
            Scan profile
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-ivory transition-colors hover:border-accent/40 hover:bg-accent/10 md:hidden"
          >
            <span className="relative flex h-3.5 w-4 flex-col justify-between">
              <span
                className={`h-px w-full bg-current transition-transform duration-300 ${
                  open ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`h-px w-full bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-2xl border border-white/10 bg-[#09090a]/90 backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col gap-1 p-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm text-muted transition-colors hover:bg-white/[0.04] hover:text-ivory"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#launch"
                onClick={() => setOpen(false)}
                className="btn-editorial btn-editorial-primary mt-2 h-10 w-full text-[9px] tracking-[0.2em]"
              >
                Scan your profile →
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
