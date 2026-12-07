import type { ReactNode } from "react";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  meta?: ReactNode;
}

/**
 * Contact-sheet section header: a frame index, a sans-serif headline, and the
 * sample size / source note on the right. No decorative eyebrows.
 */
export function SectionHeading({
  index,
  label,
  title,
  meta,
}: SectionHeadingProps) {
  return (
    <div className="grid gap-3 border-b border-line pb-4 sm:grid-cols-[9rem_1fr] sm:items-end lg:grid-cols-[10rem_1fr_auto]">
      <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em]">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="h-px w-5 bg-accent/50" />
        <span className="text-faint">{label}</span>
      </div>

      <h2 className="text-balance font-sans text-3xl font-semibold uppercase leading-[0.94] tracking-[-0.04em] text-ivory sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {meta ? (
        <p className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.12em] text-faint lg:max-w-[16rem] lg:text-right">
          {meta}
        </p>
      ) : null}
    </div>
  );
}
