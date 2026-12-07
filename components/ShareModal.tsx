"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import type { Verdict } from "@/lib/insights/types";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  displayName: string;
  username: string;
  verdict: Verdict;
}

export function ShareModal({
  isOpen,
  onClose,
  displayName,
  username,
  verdict,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [isPreparingShare, setIsPreparingShare] = useState(false);
  const [canNativeShare] = useState(
    () => typeof navigator !== "undefined" && typeof navigator.share === "function",
  );
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const imageUrl = `/report/${encodeURIComponent(username)}/share-image`;
  const downloadUrl = `${imageUrl}?download=1`;

  useEffect(() => {
    if (!isOpen) return;

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
      previousFocus?.focus();
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2500);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  const shareUrl =
    typeof window !== "undefined"
      ? window.location.href.split("#")[0]
      : `https://boxdit.local/report/${username}`;
  const shareText = `My Letterboxd taste sheet on Boxdit: "${verdict.headline}"`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      // Clipboard access can be blocked; the URL remains visible.
    }
  };

  const handleNativeShare = async () => {
    if (!navigator.share) return;
    setIsPreparingShare(true);

    try {
      const response = await fetch(imageUrl);
      if (response.ok && typeof navigator.canShare === "function") {
        const blob = await response.blob();
        const file = new File([blob], `boxdit-${username}.png`, {
          type: "image/png",
        });

        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: `${displayName} on Boxdit`,
            text: shareText,
          });
          return;
        }
      }

      await navigator.share({
        title: `${displayName} on Boxdit`,
        text: shareText,
        url: shareUrl,
      });
    } catch {
      // User dismissed the share sheet, or file sharing is unavailable.
    } finally {
      setIsPreparingShare(false);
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
          aria-labelledby="share-sheet-heading"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/85 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto border border-line bg-[#0b0b0d] p-5 shadow-[0_50px_120px_-40px_rgba(0,0,0,1)] sm:p-6"
          >
            <button
              ref={closeButtonRef}
              onClick={onClose}
              aria-label="Close share sheet"
              className="absolute right-4 top-4 z-20 flex h-8 w-8 cursor-pointer items-center justify-center border border-line text-faint transition-colors hover:border-line-strong hover:text-ivory"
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

            <div className="border-b border-line pb-4 pr-10">
              <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-accent">
                9:16 share card
              </span>
              <h3
                id="share-sheet-heading"
                className="mt-2 font-sans text-2xl font-semibold uppercase leading-[0.98] tracking-[-0.03em] text-ivory"
              >
                Take the sheet with you.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                A real 1080 × 1920 image, generated from this report. The twin,
                signature film and blind spot are the ones on this sheet.
              </p>
            </div>

            <div className="mt-5 flex justify-center border border-line bg-[#060607] p-2">
              <Image
                src={imageUrl}
                alt={`9:16 share card for ${displayName}`}
                width={1080}
                height={1920}
                unoptimized
                priority
                className="h-auto max-h-[46vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="mt-5 space-y-2.5">
              <a
                href={downloadUrl}
                download={`boxdit-${username}.png`}
                className="btn-editorial btn-editorial-primary h-10 w-full text-[9px] tracking-[0.18em]"
              >
                <span>Download PNG ↓</span>
              </a>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  onClick={handleCopy}
                  className="btn-editorial btn-editorial-ghost h-9 cursor-pointer text-[8px] tracking-[0.14em]"
                >
                  {copied ? "Link copied ✓" : "Copy report link"}
                </button>

                <a
                  href={twitterShareUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial btn-editorial-ghost h-9 text-[8px] tracking-[0.14em]"
                >
                  Share on X ↗
                </a>
              </div>

              {canNativeShare && (
                <button
                  onClick={handleNativeShare}
                  disabled={isPreparingShare}
                  className="btn-editorial btn-editorial-ghost h-9 w-full cursor-pointer text-[8px] tracking-[0.14em] disabled:cursor-wait disabled:opacity-60"
                >
                  {isPreparingShare ? "Preparing image…" : "Share image via system"}
                </button>
              )}
            </div>

            <p className="mt-4 border-t border-line pt-3 font-mono text-[8px] uppercase leading-relaxed tracking-[0.12em] text-faint">
              Preview and download come from the same generated file. No fake
              score, no invented percentile.
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
