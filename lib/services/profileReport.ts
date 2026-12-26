import {
  getLetterboxdProfile,
  normalizeUsername,
  type LetterboxdProfile,
} from "../scraper";
import {
  analyzeProfileAsync,
  type ProfileAnalytics,
} from "../analytics";
import {
  getCachedProfile,
  profileCacheKey,
  setCachedProfile,
  type CachedProfileReport,
} from "../cache/cache";
import { cacheLog } from "../cache/config";
import { getBatchMovieDetailsCached } from "./movieMetadata";
import { getCircleAnalysis } from "./circleData";
import { generateVerdict } from "../insights/verdict";
import {
  attachBlindSpotFixes,
  buildSignatureFilm,
  findBlindSpots,
} from "../insights/map";
import { buildAccentTheme } from "../insights/accent";
import { enrichReportWithGroq, isGroqConfigured } from "../ai/groq";
import { normalizeSlug, type MovieDetails } from "../movie";
import type {
  BlindSpot,
  CircleAnalysis,
  SignatureFilm,
} from "../insights/types";

const WATCHLIST_FIX_LIMIT = 20;
const CANON_FIX_LIMIT = 15;

export interface GetProfileReportOptions {
  /** Ignore any cached report, scrape again and replace the cache entry. */
  forceRefresh?: boolean;
}

/**
 * In-flight generations keyed by username. Concurrent requests for the same
 * profile share a single scrape instead of launching several browsers.
 */
const inFlight = new Map<string, Promise<CachedProfileReport>>();

interface TasteMapSections {
  signatureFilm: SignatureFilm | null;
  blindSpots: BlindSpot[];
}

function pickDetails(
  slugs: string[],
  details: Map<string, MovieDetails>
): Map<string, MovieDetails> {
  const picked = new Map<string, MovieDetails>();
  for (const slug of slugs) {
    const normalized = normalizeSlug(slug);
    const movie = details.get(normalized);
    if (movie) picked.set(normalized, movie);
  }
  return picked;
}

/**
 * Builds the Map. Language/director fixes need metadata for watchlist and canon
 * candidates; decade fixes use the year already scraped, so they never trigger
 * extra requests.
 */
async function buildTasteMapSections(
  profile: LetterboxdProfile,
  movieDetails: MovieDetails[],
  circle: CircleAnalysis | null
): Promise<TasteMapSections> {
  const signatureFilm = buildSignatureFilm(profile, movieDetails);
  const blindSpots = findBlindSpots(profile, movieDetails);

  const needsFixMetadata = blindSpots.some(
    (spot) => spot.kind === "language" || spot.kind === "director"
  );

  let watchlistDetails = new Map<string, MovieDetails>();
  let canonDetails = new Map<string, MovieDetails>();

  if (needsFixMetadata) {
    const watchlistCandidates = profile.watchlist.slice(0, WATCHLIST_FIX_LIMIT);
    const canonCandidates = (circle?.canon ?? []).slice(0, CANON_FIX_LIMIT);
    const candidateSlugs = [
      ...new Set([
        ...watchlistCandidates.map((film) => film.slug),
        ...canonCandidates.map((film) => film.slug),
      ]),
    ];

    if (candidateSlugs.length > 0) {
      try {
        const details = await getBatchMovieDetailsCached(candidateSlugs, 20);
        watchlistDetails = pickDetails(
          watchlistCandidates.map((film) => film.slug),
          details
        );
        canonDetails = pickDetails(
          canonCandidates.map((film) => film.slug),
          details
        );
      } catch (error) {
        // A failed fix lookup should leave the blind spots with their
        // discovery links, not fail the whole report.
        console.warn(
          `Could not load Map fix metadata: ${
            error instanceof Error ? error.message : String(error)
          }`
        );
      }
    }
  }

  return {
    signatureFilm,
    blindSpots: attachBlindSpotFixes(blindSpots, {
      watchlist: profile.watchlist,
      canon: circle?.canon ?? [],
      watchlistDetails,
      canonDetails,
    }),
  };
}

async function generateReport(username: string): Promise<CachedProfileReport> {
  cacheLog("Scraping Letterboxd...");
  const profile = await getLetterboxdProfile(username);

  // Metadata enrichment and the circle's RSS scan are independent. Running
  // them together keeps the cold report within the ~5s circle budget.
  const [analysis, circle] = await Promise.all([
    analyzeProfileAsync(profile, new Date(), getBatchMovieDetailsCached),
    getCircleAnalysis(profile),
  ]);
  const { analytics, movieDetails } = analysis;

  const map = await buildTasteMapSections(profile, movieDetails, circle);

  const accent = await buildAccentTheme({
    posterUrl:
      map.signatureFilm?.posterUrl ??
      profile.films.find((film) => film.posterUrl)?.posterUrl ??
      null,
    genre: analytics.genreStats.favoriteGenre,
  });

  const templateVerdict = generateVerdict({
    totalFilms: analytics.totalMoviesWatched,
    averageRating: analytics.ratings.averageRating,
    favoriteDecade: analytics.releaseYears.favoriteDecade?.decade ?? null,
    favoriteGenre: analytics.genreStats.favoriteGenre,
    diaryEntries: profile.recentActivity.length,
    topBlindSpot: map.blindSpots[0] ?? null,
    twin: circle?.twin ?? null,
    yourRank: circle?.yourRank ?? null,
    scannedMembers: circle?.responded ?? 0,
  });

  const baseAnalytics: ProfileAnalytics = {
    ...analytics,
    circle: circle ?? null,
    signatureFilm: map.signatureFilm,
    blindSpots: map.blindSpots,
    accent,
    verdict: {
      ...templateVerdict,
      source: "template",
    },
  };

  const enriched = await enrichReportWithGroq(profile, baseAnalytics);

  const withSections: ProfileAnalytics = {
    ...baseAnalytics,
    verdict: enriched.verdict,
    signatureFilm: enriched.signatureFilm,
    blindSpots: enriched.blindSpots,
  };

  return setCachedProfile(username, { profile, analytics: withSections });
}

/**
 * Cache-first profile report pipeline:
 *
 *   Request → Cache → hit? → return
 *                   → miss → Scraper → Analytics + Mirror + Map → cache → return
 *
 * Scraper errors (ProfileNotFoundError, ProfileFetchError, ...) propagate
 * unchanged and are never cached. A failed circle scan only removes the Mirror
 * section; it never fails the report.
 */
export async function getProfileReport(
  username: string,
  options: GetProfileReportOptions = {}
): Promise<CachedProfileReport> {
  // Use the scraper's normalization so cache keys match scraped usernames.
  const key = profileCacheKey(normalizeUsername(username));
  if (!key) throw new Error("A valid Letterboxd username is required.");

  if (options.forceRefresh) {
    cacheLog(`↻ Force refresh: ${key}`);
  } else {
    const cached = await getCachedProfile(key);
    if (cached) {
      if (isGroqConfigured() && cached.analytics.verdict.source !== "ai") {
        const pendingUpgrade = inFlight.get(key);
        if (pendingUpgrade) return pendingUpgrade;

        const upgrade = (async () => {
          cacheLog(`✦ Upgrading cached report with Groq AI: ${key}`);
          const enriched = await enrichReportWithGroq(
            cached.profile,
            cached.analytics
          );
          if (enriched.verdict.source !== "ai") return cached;
          return setCachedProfile(key, {
            profile: cached.profile,
            analytics: {
              ...cached.analytics,
              verdict: enriched.verdict,
              signatureFilm: enriched.signatureFilm,
              blindSpots: enriched.blindSpots,
            },
          });
        })().finally(() => {
          inFlight.delete(key);
        });

        inFlight.set(key, upgrade);
        return upgrade;
      }

      cacheLog(`✓ Cache hit: ${key}`);
      return cached;
    }
    cacheLog(`↻ Cache miss: ${key}`);
  }

  const pending = inFlight.get(key);
  if (pending) {
    cacheLog(`… Awaiting in-progress generation: ${key}`);
    return pending;
  }

  const generation = generateReport(key).finally(() => {
    inFlight.delete(key);
  });
  inFlight.set(key, generation);
  return generation;
}
