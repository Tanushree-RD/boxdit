"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const SAMPLE_USERS = ["da7e", "nalyd"];

interface UsernameFormProps {
  formId?: string;
}

export function UsernameForm({ formId = "launch" }: UsernameFormProps) {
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
    <div className="w-full min-w-0 max-w-md">
      <form
        id={formId}
        onSubmit={handleSubmit}
        className={`group relative flex items-center gap-1 rounded-full border p-1 pl-3.5 transition-all duration-300 sm:pl-4 ${
          isFocused
            ? "border-accent/60 bg-surface-raised shadow-[0_24px_70px_-24px_var(--glow)]"
            : "border-line bg-surface-subtle hover:border-line-strong"
        } backdrop-blur-xl`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-3.5 w-3.5 shrink-0 text-faint transition-colors group-focus-within:text-accent"
        >
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.5 4.5" strokeLinecap="round" />
        </svg>

        <span className="hidden pl-0.5 font-mono text-[11px] text-faint sm:inline">
          letterboxd.com/
        </span>
        <span className="pl-0.5 font-mono text-[11px] text-faint sm:hidden">
          @
        </span>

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
          autoCapitalize="none"
          spellCheck="false"
          aria-label="Letterboxd username"
          className="h-9 min-w-0 flex-1 border-0 bg-transparent px-1 font-mono text-[13px] tracking-tight text-foreground placeholder:text-faint focus:outline-none focus-visible:outline-none disabled:opacity-40"
        />

        <button
          type="submit"
          disabled={!username.trim() || isLoading}
          className="btn-editorial btn-editorial-primary h-8 shrink-0 cursor-pointer rounded-full px-3.5 text-[9px] tracking-[0.15em] sm:h-9 sm:px-4"
        >
          {isLoading ? (
            <span className="inline-flex items-center gap-2">
              <svg
                className="h-3.5 w-3.5 animate-spin"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                aria-hidden="true"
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
      </form>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-2 font-mono text-[9px] uppercase tracking-[0.16em] text-faint">
        <div className="flex items-center gap-3">
          <span>Public profiles only</span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden sm:inline">No sign-in</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span>Try</span>
          {SAMPLE_USERS.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => handleQuickFill(sample)}
              disabled={isLoading}
              className="cursor-pointer rounded-full border border-line px-2 py-0.5 text-muted transition-colors hover:border-accent/40 hover:text-accent-bright disabled:opacity-40"
            >
              @{sample}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
