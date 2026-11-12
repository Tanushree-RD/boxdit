"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

const navItems = [
  { label: "Capabilities", href: "#features" },
  { label: "Specimen", href: "#showcase" },
  { label: "Methodology", href: "#how-it-works" },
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
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div
        className={`mx-auto w-full max-w-6xl rounded-2xl border transition-all duration-500 ${
          scrolled || open
            ? "border-line bg-[#0a0b0d]/80 shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex h-16 items-center justify-between gap-4 px-3 sm:px-5">
          {/* Brand */}
          <Link
            href="/"
            className="group flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-accent/30 bg-gradient-to-br from-accent/25 via-accent/10 to-transparent">
              <span className="font-display text-lg italic leading-none text-accent-bright">
                B
              </span>
              <span className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.3em] text-ivory">
                Boxdit
              </span>
              <span className="mt-1 hidden whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.24em] text-faint lg:block">
                Cinematic taste intelligence
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="group relative rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition-colors duration-300 hover:text-ivory"
              >
                {item.label}
                <span className="absolute inset-x-3 -bottom-px h-px origin-left scale-x-0 bg-gradient-to-r from-accent/70 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-faint lg:flex">
              <span className="h-1.5 w-1.5 animate-pulse-soft rounded-full bg-sage shadow-[0_0_8px_rgba(168,195,160,0.7)]" />
              Archive live
            </span>

            <div className="hidden sm:block">
              <a
                href="#launch"
                className="btn-editorial btn-editorial-primary h-9 px-4 text-[9px] tracking-[0.18em]"
              >
                <span>Create dossier</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ivory transition-colors hover:border-accent/30 hover:bg-accent/5 md:hidden"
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

        {/* Mobile panel */}
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden md:hidden"
            >
              <nav className="flex flex-col gap-1 border-t border-line px-3 py-4">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-3 py-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted transition-colors hover:bg-white/[0.03] hover:text-ivory"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#launch"
                  onClick={() => setOpen(false)}
                  className="btn-editorial btn-editorial-primary mt-2 h-10 w-full text-[9px] tracking-[0.2em]"
                >
                  Create your dossier →
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
