"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const SAMPLE_USERS = [
  { username: "karsten", archetype: "The Thoughtful Cinephile" },
  { username: "davidehrlich", archetype: "The Auteur Loyalist" },
  { username: "letterboxd", archetype: "The Canonical Archivist" },
];

export function UsernameForm() {
  const [username, setUsername] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = username.trim().replace(/^@/, "");
    if (!trimmed || isLoading) return;
    setIsLoading(true);
    router.push(`/report/${encodeURIComponent(trimmed)}`);
  };

  const handleQuickFill = (name: string) => {
    setUsername(name);
    setIsLoading(true);
    router.push(`/report/${encodeURIComponent(name)}`);
  };

  return (
    <div className="w-full max-w-xl min-w-0">
      {/* Search input */}
      <form
        id="launch"
        onSubmit={handleSubmit}
        className={`group relative rounded-2xl border p-2 transition-all duration-400 ${
          isFocused
            ? "border-accent/45 bg-[#0d0e10] shadow-[0_0_0_4px_rgba(232,181,111,0.07),0_24px_60px_-30px_rgba(0,0,0,0.95)]"
            : "border-line bg-[#0b0c0e]/80 shadow-[0_20px_50px_-30px_rgba(0,0,0,0.9)] hover:border-line-strong"
        } backdrop-blur-xl`}
      >
        <div className="flex items-center gap-2">
          <div className="flex select-none items-center gap-2.5 pl-3 text-faint">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-4 w-4 shrink-0 transition-colors duration-300 group-focus-within:text-accent"
            >
              <circle cx="11" cy="11" r="6.5" />
              <path d="m16 16 4.5 4.5" strokeLinecap="round" />
            </svg>
            <span className="hidden font-mono text-[11px] tracking-tight sm:inline">
              letterboxd.com/
            </span>
            <span className="font-mono text-[11px] sm:hidden">@</span>
          </div>

          <input
            type="text"
            name="username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder="your-handle"
            disabled={isLoading}
            autoComplete="off"
            spellCheck="false"
            aria-label="Letterboxd username"
            className="h-11 min-w-0 flex-1 border-0 bg-transparent px-1 font-mono text-sm tracking-tight text-ivory placeholder:text-faint focus:outline-none disabled:opacity-40 sm:text-[15px]"
          />

          <button
            type="submit"
            disabled={!username.trim() || isLoading}
            className="btn-editorial btn-editorial-primary h-11 shrink-0 cursor-pointer px-5 text-[10px] tracking-[0.16em]"
          >
            {isLoading ? (
              <span className="inline-flex items-center gap-2">
                <svg
                  className="h-3.5 w-3.5 animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="3"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>Reading</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <span>Inspect</span>
                <span aria-hidden="true">→</span>
              </span>
            )}
          </button>
        </div>
      </form>

      {/* Sample handles */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 font-mono text-[9px] uppercase tracking-[0.24em] text-faint">
          Try a specimen
        </span>
        {SAMPLE_USERS.map((sample) => (
          <button
            key={sample.username}
            type="button"
            onClick={() => handleQuickFill(sample.username)}
            disabled={isLoading}
            title={sample.archetype}
            className="group flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3 py-1.5 font-mono text-[10px] tracking-[0.08em] text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-accent/[0.06] hover:text-ivory"
          >
            <span className="text-faint transition-colors group-hover:text-accent">
              @
            </span>
            {sample.username}
          </button>
        ))}
      </div>

      <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-sage" />
          Public profiles only
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-accent/70" />
          No sign-in required
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1 w-1 rounded-full bg-terracotta/80" />
          Ready in seconds
        </span>
      </p>
    </div>
  );
}
