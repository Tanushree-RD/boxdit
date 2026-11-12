"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { PersonaInfo, FilmNerdScore } from "@/lib/analytics";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  displayName: string;
  username: string;
  avatar: string | null;
  persona: PersonaInfo;
  nerdScore: FilmNerdScore;
  totalMovies: number;
  avgRating: number | null;
  favoriteDecade: string;
}

const FALLBACK_AVATAR =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80";

export function ShareModal({
  isOpen,
  onClose,
  displayName,
  username,
  avatar,
  persona,
  nerdScore,
  totalMovies,
  avgRating,
  favoriteDecade,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare] = useState(
    () => typeof navigator !== "undefined" && typeof navigator.share === "function",
  );

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";
  const shareText = `Check out my Letterboxd Cinematic Dossier on Boxdit: "${persona.title}" • Cinephile Index: ${nerdScore.score}/100`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard access can be blocked; the URL remains visible.
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${displayName}'s Cinematic Dossier | Boxdit`,
          text: shareText,
          url: shareUrl,
        });
      } catch {
        // user dismissed
      }
    }
  };

  const twitterShareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    shareText,
  )}&url=${encodeURIComponent(shareUrl)}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Share cinematic dossier"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="surface-card relative z-10 max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[1.75rem] p-6 shadow-[0_50px_120px_-40px_rgba(0,0,0,1)] sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-[70px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(232,181,111,0.22) 0%, transparent 68%)",
              }}
            />

            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line text-faint transition-colors hover:border-line-strong hover:text-ivory"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </button>

            <div className="relative text-center">
              <span className="eyebrow eyebrow-dot eyebrow-accent justify-center">
                Accreditation pass
              </span>
              <h3 className="mt-3 font-display text-2xl font-light tracking-tight text-ivory">
                Cinephile credential
              </h3>
            </div>

            {/* Pass artifact */}
            <div className="relative mt-6 overflow-hidden rounded-2xl border border-accent/20 bg-[#0a0b0c]">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <div className="relative h-9 w-9 overflow-hidden rounded-full border border-accent/30 bg-surface">
                    <Image
                      src={avatar || FALLBACK_AVATAR}
                      alt={displayName}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="text-left">
                    <p className="font-display text-sm font-light leading-none text-ivory">
                      {displayName}
                    </p>
                    <p className="mt-1 font-mono text-[9px] text-faint">
                      @{username}
                    </p>
                  </div>
                </div>

                <div className="text-right font-mono text-[7px] uppercase tracking-[0.18em] text-faint">
                  <span className="block text-accent/80">Boxdit 2026</span>
                  <span>Pass 01</span>
                </div>
              </div>

              <div className="px-4 py-6 text-center">
                <span className="font-mono text-[7px] uppercase tracking-[0.26em] text-faint">
                  Official archetype
                </span>
                <p className="mt-2 font-display text-2xl font-light italic text-ivory">
                  &ldquo;{persona.title}&rdquo;
                </p>
                <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-muted">
                  {persona.tagline}
                </p>
              </div>

              <div className="grid grid-cols-3 divide-x divide-line border-t border-line">
                {[
                  ["Archive", totalMovies.toLocaleString()],
                  ["Mean", avgRating ? `${avgRating.toFixed(2)} ★` : "—"],
                  ["Index", `${nerdScore.score}/100`],
                ].map(([label, value]) => (
                  <div key={label} className="px-2 py-3 text-center">
                    <p className="font-mono text-[7px] uppercase tracking-[0.14em] text-faint">
                      {label}
                    </p>
                    <p className="mt-1 font-display text-lg font-light text-ivory">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[7px] uppercase tracking-[0.16em] text-faint">
                <span>Era · {favoriteDecade}</span>
                <span>Boxdit.com</span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 space-y-2.5">
              <button
                onClick={handleCopy}
                className="btn-editorial btn-editorial-primary h-10 w-full cursor-pointer text-[9px] tracking-[0.18em]"
              >
                {copied ? "Pass link copied ✓" : "Copy dossier link"}
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <a
                  href={twitterShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial btn-editorial-ghost h-9 text-[8px] tracking-[0.14em]"
                >
                  Share on X ↗
                </a>

                {canNativeShare ? (
                  <button
                    onClick={handleNativeShare}
                    className="btn-editorial btn-editorial-ghost h-9 cursor-pointer text-[8px] tracking-[0.14em]"
                  >
                    Share system
                  </button>
                ) : (
                  <button
                    onClick={handleCopy}
                    className="btn-editorial btn-editorial-ghost h-9 cursor-pointer text-[8px] tracking-[0.14em]"
                  >
                    Copy link
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
