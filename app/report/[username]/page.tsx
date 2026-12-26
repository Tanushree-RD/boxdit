import Link from "next/link";
import {
  LetterboxdProfile,
  ProfileFetchError,
  ProfileNotFoundError,
} from "@/lib/scraper";
import { ProfileAnalytics } from "@/lib/analytics";
import { getProfileReport } from "@/lib/services/profileReport";
import { isGroqConfigured } from "@/lib/ai/groq";
import { CinematicBackground } from "@/components/CinematicBackground";
import { UsernameForm } from "@/components/UsernameForm";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ReportPageClient } from "./ReportPageClient";

type ReportPageProps = {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata({ params }: ReportPageProps) {
  const { username } = await params;
  const handle = decodeURIComponent(username.trim());
  const title = `@${handle} — Taste Mirror & Map | BOXDIT`;
  const description = `A contact sheet of @${handle}'s Letterboxd taste: the closest taste twin, signature film, and the gaps worth chasing.`;
  const image = `/report/${encodeURIComponent(handle)}/share-image`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      images: [
        {
          url: image,
          width: 1080,
          height: 1920,
          alt: `Boxdit taste sheet for @${handle}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

function isRefreshRequested(value: string | string[] | undefined): boolean {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw === "" || raw === "1" || raw === "true";
}

export default async function ReportPage({
  params,
  searchParams,
}: ReportPageProps) {
  const { username } = await params;
  const { refresh } = await searchParams;
  const decodedUsername = decodeURIComponent(username.trim());

  let profile: LetterboxdProfile | null = null;
  let analytics: ProfileAnalytics | null = null;
  let isNotFound = false;
  let errorMessage = "";

  try {
    const report = await getProfileReport(decodedUsername, {
      forceRefresh: isRefreshRequested(refresh),
    });
    profile = report.profile;
    analytics = report.analytics;
  } catch (error) {
    if (error instanceof ProfileNotFoundError) {
      isNotFound = true;
      errorMessage = `We couldn't find a Letterboxd profile for @${decodedUsername}. Check the spelling and try again — public profiles only.`;
    } else if (error instanceof ProfileFetchError) {
      errorMessage = `Could not retrieve Letterboxd profile data for @${decodedUsername}. Check your connection and try again.`;
    } else {
      errorMessage = "An unexpected error occurred while loading this profile.";
    }
  }

  if (!profile || !analytics) {
    return (
      <main className="relative min-h-screen bg-transparent text-ivory">
        <CinematicBackground />

        <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col px-5 py-6 sm:px-8 sm:py-8">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="group flex w-fit items-center gap-2.5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-ivory"
            >
              <span className="flex h-7 w-7 items-center justify-center border border-accent/25 bg-accent/[0.07] text-sm text-accent-bright transition-transform duration-300 group-hover:-translate-x-0.5">
                ←
              </span>
              Return to index
            </Link>
            <ThemeToggle />
          </div>

          <section className="relative mt-14 border border-line bg-surface-base px-6 py-10 sm:px-10 sm:py-14">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px"
              style={{
                background:
                  "linear-gradient(90deg, transparent, color-mix(in srgb, var(--accent) 45%, transparent), transparent)",
              }}
            />

            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
                <span className="eyebrow eyebrow-dot eyebrow-accent">
                  {isNotFound ? "No negative found" : "Scan interrupted"}
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                  {isNotFound ? "404" : "502"}
                </span>
              </div>

              <h1 className="mt-8 max-w-xl text-balance font-sans text-4xl font-semibold uppercase leading-[0.95] tracking-[-0.04em] text-ivory sm:text-6xl">
                {isNotFound ? (
                  <>
                    This profile is{" "}
                    <span className="text-accent">not on the sheet.</span>
                  </>
                ) : (
                  <>
                    The scan came back{" "}
                    <span className="text-accent">empty.</span>
                  </>
                )}
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted">
                {errorMessage}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`https://letterboxd.com/${encodeURIComponent(decodedUsername)}/`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-editorial btn-editorial-ghost h-10 text-[9px] tracking-[0.16em]"
                >
                  Check on Letterboxd ↗
                </a>
                <Link
                  href="/"
                  className="btn-editorial btn-editorial-primary h-10 text-[9px] tracking-[0.16em]"
                >
                  Back to Boxdit
                </Link>
              </div>

              <div className="mt-10 border-t border-line pt-8">
                <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.2em] text-faint">
                  Or try another handle
                </p>
                <UsernameForm />
              </div>
            </div>
          </section>

          <footer className="mt-10 border-t border-line py-8 text-center">
            <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-faint">
              Boxdit · Your taste, developed
            </p>
          </footer>
        </div>
      </main>
    );
  }

  return (
    <ReportPageClient
      profile={profile}
      analytics={analytics}
      decodedUsername={decodedUsername}
      aiEnabled={isGroqConfigured()}
    />
  );
}
