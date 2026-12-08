"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
} from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";

const navItems = [
  { label: "Mirror", href: "#mirror", index: "01" },
  { label: "Map", href: "#map", index: "02" },
  { label: "Sheet", href: "#sheet", index: "03" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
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
        className={`relative mx-auto flex h-[3.65rem] w-full max-w-7xl items-center justify-between gap-3 rounded-[1.15rem] border px-2.5 transition-all duration-500 sm:px-3.5 ${
          scrolled || open
            ? "border-line bg-[var(--glass-bg)] shadow-[0_24px_70px_-38px_rgba(0,0,0,0.65)] backdrop-blur-2xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-2.5"
        >
          <span className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-[0.55rem] border border-foreground/10 bg-foreground font-display text-[1.05rem] italic leading-none text-background shadow-[0_1px_0_rgba(255,255,255,0.16)_inset] transition-transform duration-500 group-hover:-rotate-6">
            B
            <span className="absolute right-1 top-1 h-1 w-1 rounded-full bg-accent" />
          </span>
          <span className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase leading-none tracking-[0.3em] text-foreground">
              Boxdit
            </span>
            <span className="mt-1 hidden font-mono text-[7px] uppercase tracking-[0.2em] text-faint sm:block">
              Film analysis
            </span>
          </span>
        </Link>

        <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-0.5 rounded-full border border-line/80 bg-surface-subtle p-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="group flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] text-muted transition-colors duration-300 hover:bg-surface-raised hover:text-foreground"
            >
              <span className="font-mono text-[7px] tracking-[0.08em] text-faint transition-colors group-hover:text-accent">
                {item.index}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <ThemeToggle />

          <a
            href="#launch"
            className="btn-editorial btn-editorial-primary hidden h-9 px-4 text-[9px] tracking-[0.16em] sm:inline-flex"
          >
            Scan profile
            <span aria-hidden="true">→</span>
          </a>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line text-foreground transition-colors hover:border-accent/40 hover:bg-accent/10 md:hidden"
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

        <motion.span
          aria-hidden="true"
          style={{ scaleX: progress }}
          className={`pointer-events-none absolute inset-x-3 bottom-0 h-px origin-left bg-gradient-to-r from-accent via-accent/40 to-transparent transition-opacity duration-300 ${
            scrolled ? "opacity-80" : "opacity-0"
          }`}
        />
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-[1.15rem] border border-line bg-[var(--glass-bg)] shadow-[0_30px_80px_-45px_rgba(0,0,0,0.7)] backdrop-blur-2xl md:hidden"
          >
            <nav className="flex flex-col p-2">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center justify-between rounded-xl px-4 py-3.5 text-sm text-muted transition-colors hover:bg-surface-subtle hover:text-foreground"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-[8px] text-accent">
                      {item.index}
                    </span>
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-faint transition-transform duration-300 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </a>
              ))}

              <div className="mt-1 border-t border-line p-1 pt-3">
                <a
                  href="#launch"
                  onClick={() => setOpen(false)}
                  className="btn-editorial btn-editorial-primary h-10 w-full text-[9px] tracking-[0.18em]"
                >
                  Scan your profile →
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
