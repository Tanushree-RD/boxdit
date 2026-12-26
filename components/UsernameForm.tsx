"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

const SAMPLE_USERS = ["da7e", "nalyd"];

interface UsernameFormProps {
  formId?: string;
}

export function UsernameForm({ formId = "launch" }: UsernameFormProps) {
  const [username, setUsername] = useState("");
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
    if (isLoading) return;
    setUsername(name);
    setIsLoading(true);
    router.push(`/report/${encodeURIComponent(name)}`);
  };

  return (
    <div className="w-full min-w-0 max-w-md">
      <form
        id={formId}
        onSubmit={handleSubmit}
        className="flex items-center gap-2 rounded-[12px] border border-line bg-surface-base p-1.5 pl-4 transition-colors duration-300 focus-within:border-accent"
      >
        <span className="hidden shrink-0 font-mono text-xs text-faint sm:inline">
          letterboxd.com/
        </span>
        <span className="shrink-0 font-mono text-xs text-faint sm:hidden">
          @
        </span>

        <input
          type="text"
          name="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="username"
          disabled={isLoading}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck="false"
          aria-label="Letterboxd username"
          className="h-10 min-w-0 flex-1 border-0 bg-transparent px-1 font-sans text-sm font-light text-foreground placeholder:text-faint focus:outline-none focus-visible:outline-none disabled:opacity-45"
        />

        <button
          type="submit"
          disabled={!username.trim() || isLoading}
          className="inline-flex h-10 shrink-0 cursor-pointer items-center justify-center rounded-[12px] bg-accent px-5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-accent-ink transition-opacity duration-300 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-35"
        >
          {isLoading ? "Reading…" : "Inspect"}
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
        <span>Public profiles · No sign-in</span>
        <div className="flex items-center gap-3">
          <span>Try</span>
          {SAMPLE_USERS.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => handleQuickFill(sample)}
              disabled={isLoading}
              className="cursor-pointer border-b border-line pb-0.5 text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground disabled:opacity-40"
            >
              @{sample}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
