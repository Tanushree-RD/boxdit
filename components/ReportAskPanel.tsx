"use client";

import { FormEvent, useState } from "react";
import { SectionHeading } from "./SectionHeading";

interface ReportAskPanelProps {
  username: string;
  signatureTitle?: string | null;
  twinUsername?: string | null;
  topBlindSpotLabel?: string | null;
  aiModel?: string | null;
}

interface Exchange {
  role: "user" | "assistant";
  text: string;
  model?: string;
}

function formatCleanText(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/(^|\s)\*([^*\n]+)\*/g, "$1$2")
    .trim();
}

export function ReportAskPanel({
  username,
  signatureTitle,
  twinUsername,
  topBlindSpotLabel,
  aiModel,
}: ReportAskPanelProps) {
  const [question, setQuestion] = useState("");
  const [exchanges, setExchanges] = useState<Exchange[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const starterPrompts = [
    topBlindSpotLabel
      ? "What 3 films should I watch next from my blind spots and watchlist?"
      : "Based on my ratings and recent reviews, what should I watch next?",
    signatureTitle
      ? `Why does ${signatureTitle} sit at the center of my diary?`
      : "What pattern stands out most across my recent ratings and reviews?",
    twinUsername
      ? `Where do my tastes overlap and clash with @${twinUsername}?`
      : "How do my release-era preferences compare to my recent diary?",
  ];

  const ask = async (rawPrompt: string) => {
    const trimmed = rawPrompt.trim();
    if (!trimmed || isLoading) return;

    setError(null);
    setQuestion("");
    const nextHistory = [...exchanges, { role: "user" as const, text: trimmed }];
    setExchanges(nextHistory);
    setIsLoading(true);

    try {
      const response = await fetch(
        `/api/report/${encodeURIComponent(username)}/ask`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            question: trimmed,
            history: exchanges.slice(-4).map(({ role, text }) => ({ role, text })),
          }),
        }
      );

      const payload = (await response.json()) as {
        answer?: string;
        model?: string;
        error?: string;
      };

      if (!response.ok || !payload.answer) {
        throw new Error(payload.error || "Could not get an answer right now.");
      }

      setExchanges([
        ...nextHistory,
        { role: "assistant", text: payload.answer, model: payload.model },
      ]);
    } catch (err) {
      setExchanges(exchanges);
      setQuestion(trimmed);
      setError(
        err instanceof Error ? err.message : "Could not get an answer right now."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void ask(question);
  };

  return (
    <section aria-labelledby="ask-archive-heading">
      <SectionHeading
        index="12"
        label="Ask the archive"
        title={<span id="ask-archive-heading">Interrogate the sheet.</span>}
        meta={aiModel ? `Live AI · ${aiModel}` : "Grounded in scraped data"}
      />

      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
        Ask specific questions about @{username}&apos;s ratings, review voice,
        watch history, twin comparison, or what to queue next. Answers use only
        the scraped profile dossier.
      </p>

      <div className="mt-6 border border-line bg-surface-base/60 p-5 sm:p-7">
        <div className="flex flex-wrap gap-2">
          {starterPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={isLoading}
              onClick={() => void ask(prompt)}
              className="cursor-pointer border border-line bg-surface-subtle px-3 py-1.5 text-left font-mono text-[9px] leading-snug tracking-[0.06em] text-muted transition-colors hover:border-accent/40 hover:text-ivory disabled:opacity-40"
            >
              {prompt}
            </button>
          ))}
        </div>

        {exchanges.length > 0 && (
          <div className="mt-6 space-y-4 border-t border-line pt-6">
            {exchanges.map((entry, index) => (
              <div
                key={`${entry.role}-${index}`}
                className={
                  entry.role === "user"
                    ? "border-l-2 border-line-strong pl-4"
                    : "border-l-2 border-accent/60 bg-surface-subtle/60 p-4"
                }
              >
                <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-faint">
                  {entry.role === "user" ? "Question" : `Analysis${entry.model ? ` · ${entry.model}` : ""}`}
                </p>
                <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-ivory/90">
                  {entry.role === "assistant" ? formatCleanText(entry.text) : entry.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {error && (
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
            {error}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          className="mt-6 flex flex-col gap-2.5 border-t border-line pt-5 sm:flex-row sm:items-center"
        >
          <input
            type="text"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Ask about ratings, directors, blind spots, or next watches…"
            disabled={isLoading}
            maxLength={500}
            aria-label="Ask a question about this Letterboxd report"
            className="h-10 min-w-0 flex-1 border border-line bg-surface-subtle px-3.5 font-sans text-sm text-ivory placeholder:text-faint focus:border-accent/60 focus:outline-none focus-visible:outline-none disabled:opacity-45"
          />
          <button
            type="submit"
            disabled={!question.trim() || isLoading}
            className="btn-editorial btn-editorial-primary h-10 shrink-0 rounded-none px-5 text-[9px] tracking-[0.16em]"
          >
            {isLoading ? "Thinking…" : "Ask →"}
          </button>
        </form>
      </div>
    </section>
  );
}
