import { FilmItem, LetterboxdProfile, RSSEntry } from "./scraper";
import { MovieDetails, getBatchMovieDetails, normalizeSlug } from "./movie";
import { generateVerdict } from "./insights/verdict";
import type {
  AccentTheme,
  BlindSpot,
  CircleAnalysis,
  SignatureFilm,
  Verdict,
} from "./insights/types";

// --- Types ---

export interface MovieRatingSummary {
  filmTitle: string;
  rating: number;
  filmYear: number | null;
  watchedDate: string | null;
  posterUrl: string | null;
  link: string;
}

export type RatingKey =
  | "0.5"
  | "1.0"
  | "1.5"
  | "2.0"
  | "2.5"
  | "3.0"
  | "3.5"
  | "4.0"
  | "4.5"
  | "5.0";

export type RatingDistribution = Record<RatingKey, number>;

export interface DecadeStat {
  decade: string;
  count: number;
  percentage: number;
}

export interface YearStat {
  year: number;
  count: number;
}

export interface RatingStatsResult {
  totalRated: number;
  averageRating: number | null;
  highestRatedMovie: MovieRatingSummary | null;
  lowestRatedMovie: MovieRatingSummary | null;
  distribution: RatingDistribution;
}

export interface ReleaseYearStatsResult {
  favoriteDecade: DecadeStat | null;
  mostWatchedYear: YearStat | null;
  averageReleaseYear: number | null;
  decadeBreakdown: DecadeStat[];
}

export interface RewatchStatsResult {
  totalRewatches: number;
  rewatchPercentage: number;
  loggedWatchCount: number;
}

export interface TimeframeActivityStatsResult {
  thisYear: number;
  thisMonth: number;
  thisWeek: number;
}

export interface ActorStat {
  name: string;
  count: number;
}

export interface ActorStatsResult {
  favoriteActor: string | null;
  appearanceCount: number;
  totalActorsAnalyzed: number;
  topActors: ActorStat[];
}

export interface GenreStat {
  genre: string;
  count: number;
  percentage: number;
}

export interface GenreStatsResult {
  favoriteGenre: string | null;
  genreCount: number;
  breakdown: GenreStat[];
  totalGenreTags: number;
}

export interface RuntimeStatsResult {
  averageRuntimeMinutes: number | null;
  formattedRuntime: string | null;
  totalMoviesWithRuntime: number;
  totalRuntimeMinutes: number;
}

export interface InsightCardData {
  id: string;
  title: string;
  value: string;
  subtitle: string;
  icon: string;
  highlight?: boolean;
  accent?: "gold" | "emerald" | "amber" | "indigo" | "rose" | "cyan";
  posterUrl?: string | null;
  link?: string | null;
}

export interface ProfileAnalytics {
  username: string;
  displayName: string;
  totalMoviesWatched: number;
  ratings: RatingStatsResult;
  releaseYears: ReleaseYearStatsResult;
  rewatches: RewatchStatsResult;
  timeframeActivity: TimeframeActivityStatsResult;
  actorStats: ActorStatsResult;
  genreStats: GenreStatsResult;
  runtimeStats: RuntimeStatsResult;
  verdict: Verdict;
  insights: InsightCardData[];
  analyzedAt: string;
  /** Mirror section. `null` means no circle could be read, not "no overlap". */
  circle?: CircleAnalysis | null;
  /** Map section (Phase 2). */
  signatureFilm?: SignatureFilm | null;
  blindSpots?: BlindSpot[];
  /** Contact-sheet accent, extracted from the signature poster. */
  accent?: AccentTheme;
}

// --- Helper Functions ---

export const VALID_RATING_KEYS: RatingKey[] = [
  "0.5",
  "1.0",
  "1.5",
  "2.0",
  "2.5",
  "3.0",
  "3.5",
  "4.0",
  "4.5",
  "5.0",
];

export function createEmptyDistribution(): RatingDistribution {
  return {
    "0.5": 0,
    "1.0": 0,
    "1.5": 0,
    "2.0": 0,
    "2.5": 0,
    "3.0": 0,
    "3.5": 0,
    "4.0": 0,
    "4.5": 0,
    "5.0": 0,
  };
}

export function parseEntryDate(entry: RSSEntry): Date | null {
  if (entry.watchedDate) {
    const d = new Date(entry.watchedDate + "T00:00:00Z");
    if (!isNaN(d.getTime())) return d;
  }
  if (entry.pubDate) {
    const d = new Date(entry.pubDate);
    if (!isNaN(d.getTime())) return d;
  }
  return null;
}

/**
 * Calculates rating stats including average, highest/lowest rated films (with tie-break: most recently watched),
 * and 0.5-5.0 distribution strictly from user ratings.
 */
export function calculateRatingStats(entries: RSSEntry[]): RatingStatsResult {
  const distribution = createEmptyDistribution();
  const ratedEntries = entries.filter(
    (e) => typeof e.rating === "number" && e.rating >= 0.5 && e.rating <= 5.0
  );

  if (ratedEntries.length === 0) {
    return {
      totalRated: 0,
      averageRating: null,
      highestRatedMovie: null,
      lowestRatedMovie: null,
      distribution,
    };
  }

  let ratingSum = 0;
  let highest: MovieRatingSummary | null = null;
  let highestDate = -Infinity;
  let lowest: MovieRatingSummary | null = null;
  let lowestDate = -Infinity;

  for (const entry of ratedEntries) {
    const r = entry.rating!;
    ratingSum += r;

    // Normalizing rating key (e.g. 4 -> "4.0", 3.5 -> "3.5")
    const key = (Math.round(r * 2) / 2).toFixed(1) as RatingKey;
    if (key in distribution) {
      distribution[key] = (distribution[key] || 0) + 1;
    }

    const summary: MovieRatingSummary = {
      filmTitle: entry.filmTitle || entry.title,
      rating: r,
      filmYear: entry.filmYear,
      watchedDate: entry.watchedDate || entry.pubDate || null,
      posterUrl: entry.posterUrl,
      link: entry.link,
    };

    const entryTime = parseEntryDate(entry)?.getTime() ?? 0;

    // Highest rated: highest rating, tie-break with most recent watch date
    if (!highest || r > highest.rating || (r === highest.rating && entryTime > highestDate)) {
      highest = summary;
      highestDate = entryTime;
    }

    // Lowest rated: lowest rating, tie-break with most recent watch date
    if (!lowest || r < lowest.rating || (r === lowest.rating && entryTime > lowestDate)) {
      lowest = summary;
      lowestDate = entryTime;
    }
  }

  const averageRating = Number((ratingSum / ratedEntries.length).toFixed(2));

  return {
    totalRated: ratedEntries.length,
    averageRating,
    highestRatedMovie: highest,
    lowestRatedMovie: lowest,
    distribution,
  };
}

/**
 * Aggregates release year statistics (favorite decade, most watched year, average year, decade breakdown).
 */
export function calculateDecadeAndYearStats(
  films: FilmItem[],
  entries: RSSEntry[]
): ReleaseYearStatsResult {
  const allYears: number[] = [];
  const seenFilms = new Set<string>();

  // Collect from film library
  for (const film of films) {
    if (film.year && film.year > 1880 && film.year <= 2100) {
      const key = `${film.slug || film.name}-${film.year}`;
      if (!seenFilms.has(key)) {
        seenFilms.add(key);
        allYears.push(film.year);
      }
    }
  }

  // Collect from diary entries if not already collected
  for (const entry of entries) {
    if (entry.filmYear && entry.filmYear > 1880 && entry.filmYear <= 2100) {
      const key = `${entry.filmTitle || entry.title}-${entry.filmYear}`;
      if (!seenFilms.has(key)) {
        seenFilms.add(key);
        allYears.push(entry.filmYear);
      }
    }
  }

  if (allYears.length === 0) {
    return {
      favoriteDecade: null,
      mostWatchedYear: null,
      averageReleaseYear: null,
      decadeBreakdown: [],
    };
  }

  // Calculate average release year
  const totalYearsSum = allYears.reduce((sum, y) => sum + y, 0);
  const averageReleaseYear = Math.round(totalYearsSum / allYears.length);

  // Frequency by year
  const yearCounts: Record<number, number> = {};
  for (const year of allYears) {
    yearCounts[year] = (yearCounts[year] || 0) + 1;
  }

  let mostWatchedYear: YearStat | null = null;
  for (const [yearStr, count] of Object.entries(yearCounts)) {
    const year = Number(yearStr);
    if (!mostWatchedYear || count > mostWatchedYear.count) {
      mostWatchedYear = { year, count };
    }
  }

  // Frequency by decade
  const decadeCounts: Record<string, number> = {};
  for (const year of allYears) {
    const decadeStart = Math.floor(year / 10) * 10;
    const decadeKey = `${decadeStart}s`;
    decadeCounts[decadeKey] = (decadeCounts[decadeKey] || 0) + 1;
  }

  const decadeBreakdown: DecadeStat[] = Object.entries(decadeCounts)
    .map(([decade, count]) => ({
      decade,
      count,
      percentage: Number(((count / allYears.length) * 100).toFixed(1)),
    }))
    .sort((a, b) => b.count - a.count);

  const favoriteDecade = decadeBreakdown.length > 0 ? decadeBreakdown[0] : null;

  return {
    favoriteDecade,
    mostWatchedYear,
    averageReleaseYear,
    decadeBreakdown,
  };
}

/**
 * Counts actor appearances across all watched films and returns the most frequent actor.
 */
export function calculateActorStats(
  movieDetailsList: (MovieDetails | null | undefined)[]
): ActorStatsResult {
  const actorCounts: Record<string, number> = {};
  let totalActorsAnalyzed = 0;

  for (const movie of movieDetailsList) {
    if (!movie || !Array.isArray(movie.cast)) continue;
    // Count each actor once per movie
    const seenInMovie = new Set<string>();
    for (const actor of movie.cast) {
      const cleanActor = actor?.trim();
      if (cleanActor && !seenInMovie.has(cleanActor)) {
        seenInMovie.add(cleanActor);
        actorCounts[cleanActor] = (actorCounts[cleanActor] || 0) + 1;
        totalActorsAnalyzed++;
      }
    }
  }

  const topActors: ActorStat[] = Object.entries(actorCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  if (topActors.length === 0) {
    return {
      favoriteActor: null,
      appearanceCount: 0,
      totalActorsAnalyzed: 0,
      topActors: [],
    };
  }

  return {
    favoriteActor: topActors[0].name,
    appearanceCount: topActors[0].count,
    totalActorsAnalyzed,
    topActors: topActors.slice(0, 10),
  };
}

/**
 * Counts genre occurrences across all watched films and returns the most frequent genre.
 */
export function calculateGenreStats(
  movieDetailsList: (MovieDetails | null | undefined)[]
): GenreStatsResult {
  const genreCounts: Record<string, number> = {};
  let totalGenreTags = 0;

  for (const movie of movieDetailsList) {
    if (!movie || !Array.isArray(movie.genres)) continue;
    for (const genre of movie.genres) {
      const cleanGenre = genre?.trim();
      if (cleanGenre) {
        genreCounts[cleanGenre] = (genreCounts[cleanGenre] || 0) + 1;
        totalGenreTags++;
      }
    }
  }

  const breakdown: GenreStat[] = Object.entries(genreCounts)
    .map(([genre, count]) => ({
      genre,
      count,
      percentage: totalGenreTags > 0 ? Number(((count / totalGenreTags) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  if (breakdown.length === 0) {
    return {
      favoriteGenre: null,
      genreCount: 0,
      breakdown: [],
      totalGenreTags: 0,
    };
  }

  return {
    favoriteGenre: breakdown[0].genre,
    genreCount: breakdown[0].count,
    breakdown,
    totalGenreTags,
  };
}

/**
 * Calculates average runtime across all movies with runtime data.
 */
export function calculateRuntimeStats(
  movieDetailsList: (MovieDetails | null | undefined)[]
): RuntimeStatsResult {
  const validMovies = movieDetailsList.filter(
    (m): m is MovieDetails & { runtime: number } =>
      m != null && typeof m.runtime === "number" && m.runtime > 0
  );

  if (validMovies.length === 0) {
    return {
      averageRuntimeMinutes: null,
      formattedRuntime: null,
      totalMoviesWithRuntime: 0,
      totalRuntimeMinutes: 0,
    };
  }

  const totalRuntimeMinutes = validMovies.reduce((sum, m) => sum + m.runtime, 0);
  const averageRuntimeMinutes = Math.round(totalRuntimeMinutes / validMovies.length);

  const formattedRuntime = `${averageRuntimeMinutes} mins`;

  return {
    averageRuntimeMinutes,
    formattedRuntime,
    totalMoviesWithRuntime: validMovies.length,
    totalRuntimeMinutes,
  };
}

/**
 * Calculates total rewatches and rewatch percentage.
 */
export function calculateRewatchStats(entries: RSSEntry[]): RewatchStatsResult {
  const loggedWatchCount = entries.length;
  if (loggedWatchCount === 0) {
    return {
      totalRewatches: 0,
      rewatchPercentage: 0,
      loggedWatchCount: 0,
    };
  }

  const totalRewatches = entries.filter((e) => e.rewatch === true).length;
  const rewatchPercentage = Number(
    ((totalRewatches / loggedWatchCount) * 100).toFixed(1)
  );

  return {
    totalRewatches,
    rewatchPercentage,
    loggedWatchCount,
  };
}

/**
 * Calculates watch activity for this year, this month, and this week.
 */
export function calculateTimeframeActivity(
  entries: RSSEntry[],
  referenceDate: Date = new Date()
): TimeframeActivityStatsResult {
  let thisYear = 0;
  let thisMonth = 0;
  let thisWeek = 0;

  const targetYear = referenceDate.getFullYear();
  const targetMonth = referenceDate.getMonth();

  // 7-day rolling window for "this week"
  const oneWeekAgo = new Date(referenceDate.getTime() - 7 * 24 * 60 * 60 * 1000);

  for (const entry of entries) {
    const entryDate = parseEntryDate(entry);
    if (!entryDate) continue;

    const eYear = entryDate.getFullYear();
    const eMonth = entryDate.getMonth();

    if (eYear === targetYear) {
      thisYear++;
      if (eMonth === targetMonth) {
        thisMonth++;
      }
    }

    if (entryDate >= oneWeekAgo && entryDate <= referenceDate) {
      thisWeek++;
    }
  }

  return {
    thisYear,
    thisMonth,
    thisWeek,
  };
}

/**
 * Generates the 4 Deep Dive Cards strictly from scraped data:
 * 1. Highest Rated Film (tie-break: most recently watched)
 * 2. Lowest Rated Film (tie-break: most recently watched)
 * 3. Movies Watched This Year (diary entries in current year)
 * 4. Average Runtime (average across all movies with runtime data)
 */
export function generateDeepDiveCards(
  ratings: RatingStatsResult,
  timeframe: TimeframeActivityStatsResult,
  runtimeStats: RuntimeStatsResult,
  referenceDate: Date = new Date()
): InsightCardData[] {
  const cards: InsightCardData[] = [];
  const currentYear = referenceDate.getFullYear();

  // 1. Highest Rated Film
  if (ratings.highestRatedMovie) {
    cards.push({
      id: "highest-rated",
      title: "Highest Rated Film",
      value: ratings.highestRatedMovie.filmTitle,
      subtitle: `${ratings.highestRatedMovie.rating.toFixed(1)} ★ · highest in diary window`,
      icon: "trophy",
      accent: "emerald",
      posterUrl: ratings.highestRatedMovie.posterUrl,
      link: ratings.highestRatedMovie.link,
    });
  } else {
    cards.push({
      id: "highest-rated",
      title: "Highest Rated Film",
      value: "Not enough data",
      subtitle: "No rated films in activity",
      icon: "trophy",
      accent: "emerald",
    });
  }

  // 2. Lowest Rated Film
  if (ratings.lowestRatedMovie) {
    cards.push({
      id: "lowest-rated",
      title: "Lowest Rated Film",
      value: ratings.lowestRatedMovie.filmTitle,
      subtitle: `${ratings.lowestRatedMovie.rating.toFixed(1)} ★ · lowest in diary window`,
      icon: "thumb-down",
      accent: "rose",
      posterUrl: ratings.lowestRatedMovie.posterUrl,
      link: ratings.lowestRatedMovie.link,
    });
  } else {
    cards.push({
      id: "lowest-rated",
      title: "Lowest Rated Film",
      value: "Not enough data",
      subtitle: "No rated films in activity",
      icon: "thumb-down",
      accent: "rose",
    });
  }

  // 3. Movies Watched This Year
  cards.push({
    id: "this-year",
    title: "Movies Watched This Year",
    value: `${timeframe.thisYear} films`,
    subtitle: `Logged in ${currentYear}`,
    icon: "calendar",
    accent: "emerald",
  });

  // 4. Average Runtime
  if (runtimeStats.averageRuntimeMinutes !== null && runtimeStats.totalMoviesWithRuntime > 0) {
    cards.push({
      id: "runtime",
      title: "Average Runtime",
      value: runtimeStats.formattedRuntime || `${runtimeStats.averageRuntimeMinutes} mins`,
      subtitle: `Across ${runtimeStats.totalMoviesWithRuntime} films with runtime`,
      icon: "clock",
      accent: "indigo",
    });
  } else {
    cards.push({
      id: "runtime",
      title: "Average Runtime",
      value: "Not enough data",
      subtitle: "No runtime data available",
      icon: "clock",
      accent: "indigo",
    });
  }

  return cards;
}

// Backward compatibility alias for generateInsightCards
export const generateInsightCards = (
  _profile: LetterboxdProfile,
  ratings: RatingStatsResult,
  _releaseYears: ReleaseYearStatsResult,
  timeframe: TimeframeActivityStatsResult,
  runtimeStats?: RuntimeStatsResult,
  referenceDate: Date = new Date()
): InsightCardData[] => {
  return generateDeepDiveCards(
    ratings,
    timeframe,
    runtimeStats || {
      averageRuntimeMinutes: null,
      formattedRuntime: null,
      totalMoviesWithRuntime: 0,
      totalRuntimeMinutes: 0,
    },
    referenceDate
  );
};

/**
 * Main analytics engine: calculates all stats for a Letterboxd profile.
 */
export function analyzeProfile(
  profile: LetterboxdProfile,
  movieDetailsList: (MovieDetails | null | undefined)[] = [],
  referenceDate: Date = new Date()
): ProfileAnalytics {
  const totalMoviesWatched =
    profile.filmsCount > 0
      ? profile.filmsCount
      : Math.max(profile.films.length, profile.recentActivity.length);

  const ratings = calculateRatingStats(profile.recentActivity);
  const releaseYears = calculateDecadeAndYearStats(
    profile.films,
    profile.recentActivity
  );
  const rewatches = calculateRewatchStats(profile.recentActivity);
  const timeframeActivity = calculateTimeframeActivity(
    profile.recentActivity,
    referenceDate
  );

  const actorStats = calculateActorStats(movieDetailsList);
  const genreStats = calculateGenreStats(movieDetailsList);
  const runtimeStats = calculateRuntimeStats(movieDetailsList);

  const verdict = generateVerdict({
    totalFilms: totalMoviesWatched,
    averageRating: ratings.averageRating,
    favoriteDecade: releaseYears.favoriteDecade?.decade ?? null,
    favoriteGenre: genreStats.favoriteGenre,
    diaryEntries: profile.recentActivity.length,
  });
  const insights = generateDeepDiveCards(
    ratings,
    timeframeActivity,
    runtimeStats,
    referenceDate
  );

  // Development logging to verify metrics per user
  console.log(`\n======================================================`);
  console.log(`[Analytics for @${profile.username}]`);
  console.log(`- Total scraped films: ${totalMoviesWatched}`);
  console.log(`- Total movie metadata fetched: ${movieDetailsList.length}`);
  console.log(
    `- Top 10 genres:`,
    genreStats.breakdown.slice(0, 10).map((g) => `${g.genre} (${g.count})`)
  );
  console.log(
    `- Top 10 actors:`,
    actorStats.topActors.slice(0, 10).map((a) => `${a.name} (${a.count})`)
  );
  console.log(`======================================================\n`);

  return {
    username: profile.username,
    displayName: profile.displayName,
    totalMoviesWatched,
    ratings,
    releaseYears,
    rewatches,
    timeframeActivity,
    actorStats,
    genreStats,
    runtimeStats,
    verdict,
    insights,
    analyzedAt: referenceDate.toISOString(),
  };
}

/**
 * Deterministically picks `count` items spread evenly across `items`.
 *
 * Used to enrich a representative slice of the library instead of only the
 * newest films, so genre/country/runtime claims are not skewed toward the
 * last page of the profile.
 */
export function stratifiedSample<T>(items: T[], count: number): T[] {
  if (count <= 0 || items.length === 0) return [];
  if (count >= items.length) return [...items];
  if (count === 1) return [items[Math.floor(items.length / 2)]];

  const result: T[] = [];
  const step = (items.length - 1) / (count - 1);

  for (let i = 0; i < count; i++) {
    result.push(items[Math.round(i * step)]);
  }

  return result;
}

/**
 * Asynchronously enriches a representative slice of the scraped library with
 * movie metadata and performs complete analytics.
 *
 * The recent diary is always included; the remaining budget is filled with a
 * stratified sample across the full library.
 */
export type MovieDetailsLoader = (
  slugs: string[],
  concurrency?: number
) => Promise<Map<string, MovieDetails>>;

export interface ProfileAnalysisResult {
  analytics: ProfileAnalytics;
  /** The enriched sample, in the same deterministic order as the request. */
  movieDetails: MovieDetails[];
}

export const METADATA_SAMPLE_SIZE = 120;

export function selectMetadataSlugs(
  profile: LetterboxdProfile,
  target: number = METADATA_SAMPLE_SIZE
): string[] {
  const diarySlugs: string[] = [];
  const seen = new Set<string>();

  for (const entry of profile.recentActivity) {
    const slug = normalizeSlug(entry.link);
    if (slug && !seen.has(slug)) {
      seen.add(slug);
      diarySlugs.push(slug);
    }
  }

  const librarySlugs: string[] = [];
  for (const film of profile.films) {
    if (film.slug && !seen.has(film.slug)) {
      seen.add(film.slug);
      librarySlugs.push(film.slug);
    }
  }

  const remaining = Math.max(target - diarySlugs.length, 0);
  const sampled = stratifiedSample(librarySlugs, remaining);

  return [...diarySlugs, ...sampled].slice(0, target);
}

export async function analyzeProfileAsync(
  profile: LetterboxdProfile,
  referenceDate: Date = new Date(),
  loadMovieDetails: MovieDetailsLoader = getBatchMovieDetails
): Promise<ProfileAnalysisResult> {
  const allSlugs = selectMetadataSlugs(profile);

  console.log(
    `[Analytics] Metadata sample for @${profile.username}: ${allSlugs.length} slugs ` +
      `(${profile.recentActivity.length} diary, ${profile.films.length} library)`
  );

  const detailsMap = await loadMovieDetails(allSlugs, 20);
  const movieDetailsList = Array.from(detailsMap.values());

  return {
    analytics: analyzeProfile(profile, movieDetailsList, referenceDate),
    movieDetails: movieDetailsList,
  };
}


