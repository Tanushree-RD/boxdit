/**
 * Shared data shapes for the "Mirror & Map" report.
 *
 * Everything here is derived from scraped Letterboxd data. Optional or nullable
 * fields mean "the data does not support this claim", never "invent a value".
 */

export interface Verdict {
  /** One-sentence, data-derived summary of the profile. */
  headline: string;
  /** Short evidence chips shown under the verdict. */
  basis: string[];
  /** Whether the verdict copy came from AI synthesis or deterministic template. */
  source?: "ai" | "template";
  /** Model identifier when synthesized by AI. */
  model?: string;
}

/** Per-profile palette derived from the signature poster. */
export interface AccentTheme {
  base: string;
  bright: string;
  deep: string;
  /** Readable text color for solid accent surfaces. */
  ink: string;
  glow: string;
}

export interface SharedFilm {
  slug: string;
  title: string;
  year: number | null;
  posterUrl: string | null;
  yourRating: number;
  theirRating: number;
}

export interface TasteTwin {
  username: string;
  displayName: string;
  avatar: string | null;
  sharedCount: number;
  /** Shared ratings within half a star of each other. */
  alignedCount: number;
  /** 0..1, from mean absolute rating difference. */
  alignment: number;
  /** Alignment weighted by how many ratings were shared. */
  score: number;
  /** Up to three closest matches, for display. */
  sharedFilms: SharedFilm[];
}

export interface CircleDiaryEntry {
  slug: string;
  title: string;
  year: number | null;
  posterUrl: string | null;
  rating: number | null;
  rewatch: boolean;
  watchedDate: string | null;
}

export interface CircleMember {
  username: string;
  displayName: string;
  avatar: string | null;
  status: "ok" | "empty" | "error";
  entries: CircleDiaryEntry[];
}

export interface CanonFilm {
  slug: string;
  title: string;
  year: number | null;
  posterUrl: string | null;
  memberCount: number;
  /** Number of circle diaries that were successfully scanned. */
  scannedCount: number;
  averageCircleRating: number | null;
}

export interface CircleRank {
  /** e.g. "2nd most generous rater". */
  label: string;
  position: number;
  /** Circle members with comparable diaries, plus the user. */
  of: number;
}

export interface CircleAnalysis {
  /** Total following count as reported by Letterboxd. */
  totalFollowing: number;
  /** Following members we attempted to scan (max 24). */
  sampled: number;
  /** Members whose RSS was successfully read (including empty diaries). */
  responded: number;
  twin: TasteTwin | null;
  opposite: TasteTwin | null;
  /** Highest-overlap member when nobody reaches the twin threshold. */
  closestOverlap: TasteTwin | null;
  canon: CanonFilm[];
  circleAverages: {
    meanRating: number | null;
    medianYear: number | null;
    rewatchRate: number | null;
    comparableMembers: number;
    ratedEntries: number;
  };
  you: {
    meanRating: number | null;
    medianYear: number | null;
    rewatchRate: number | null;
    ratedCount: number;
  };
  yourRank: CircleRank | null;
}

export interface SignatureFilm {
  slug: string;
  title: string;
  year: number | null;
  posterUrl: string | null;
  backdropUrl: string | null;
  userRating: number | null;
  reasons: string[];
  sampleSize: number;
}

export type BlindSpotKind = "decade" | "language" | "director";

export interface BlindSpotFix {
  slug: string;
  title: string;
  year: number | null;
  posterUrl: string | null;
  source: "watchlist" | "circle";
  note: string;
}

export interface BlindSpotAiPick {
  title: string;
  year: number | null;
  director: string;
  why: string;
}

export interface BlindSpot {
  kind: BlindSpotKind;
  label: string;
  /** Dimension value used to match a fix: "1980s", "French", a director name. */
  target: string;
  evidence: string;
  /** null means the claim comes from the full library, not a sample. */
  sampleSize: number | null;
  fix: BlindSpotFix | null;
  /** Curated AI suggestion when no watchlist/canon fix matched. */
  aiPick?: BlindSpotAiPick | null;
  /** Letterboxd discovery link when no credible fix exists. */
  fallbackHref: string | null;
}
