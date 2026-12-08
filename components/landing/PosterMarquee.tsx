import Image from "next/image";
import Link from "next/link";
import { SAMPLE_POSTERS, SAMPLE_PROFILE } from "@/lib/landing/sample";

function PosterRow({
  posters,
  reverse = false,
  compact = false,
}: {
  posters: typeof SAMPLE_POSTERS;
  reverse?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="marquee-shell overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
      <div
        className={`flex w-max ${reverse ? "marquee-row-reverse" : "marquee-row"}`}
      >
        {[0, 1].map((set) => (
          <div
            key={set}
            className="flex gap-2.5 pr-2.5 sm:gap-3 sm:pr-3"
            aria-hidden={set === 1}
          >
            {posters.map((poster) => (
              <div
                key={`${set}-${poster.slug}`}
                className={`group relative aspect-[2/3] shrink-0 overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.03] ${
                  compact ? "w-20 sm:w-24 md:w-28" : "w-24 sm:w-32 md:w-36"
                }`}
              >
                <Image
                  src={poster.src}
                  alt={set === 0 ? `${poster.title} poster` : ""}
                  width={600}
                  height={900}
                  sizes={compact ? "112px" : "144px"}
                  className={`h-full w-full object-cover transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100 group-hover:grayscale-0 ${
                    compact ? "opacity-30 grayscale" : "opacity-80"
                  }`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function PosterMarquee() {
  const reversed = [...SAMPLE_POSTERS].reverse();

  return (
    <section
      aria-label="A live poster library from the specimen report"
      className="relative border-y border-white/[0.06] py-5 sm:py-7"
    >
      <div className="mx-auto mb-4 flex w-full max-w-7xl items-center justify-between px-5 sm:px-8">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
          A live library <span className="px-1 text-accent">/</span>{" "}
          <span className="text-white/75">@{SAMPLE_PROFILE.username}</span>
        </p>
        <Link
          href={`/report/${SAMPLE_PROFILE.username}`}
          className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/55 transition-colors hover:text-accent-bright"
        >
          {SAMPLE_PROFILE.filmCount.toLocaleString("en-US")} films ↗
        </Link>
      </div>

      <div className="space-y-2.5">
        <PosterRow posters={SAMPLE_POSTERS} />
        <PosterRow posters={reversed} reverse compact />
      </div>
    </section>
  );
}
