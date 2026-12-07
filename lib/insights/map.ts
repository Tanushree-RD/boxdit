import type { FilmItem, LetterboxdProfile } from "../scraper";
import type { MovieDetails } from "../movie";
import type {
  BlindSpot,
  BlindSpotFix,
  CanonFilm,
  SignatureFilm,
} from "./types";

/**
 * The Map is deliberately conservative.
 *
 * The signature film needs a real rated sample. Blind spots either come from
 * the full library (decades) or are explicitly labelled with their sample size.
 * When no credible watchlist/circle fix exists, the card keeps a discovery link
 * instead of inventing a recommendation.
 */

export const MIN_SIGNATURE_FILMS = 30;
export const MIN_LANGUAGE_SAMPLE = 60;
export const MIN_DIRECTOR_SAMPLE = 30;
export const MIN_DECADE_LIBRARY = 100;
export const MAX_BLIND_SPOTS = 3;

type MapProfile = Pick<
  LetterboxdProfile,
  "films" | "recentActivity" | "watchlist"
>;

interface RatedFilm {
  details: MovieDetails;
  rating: number;
}

interface FixContext {
  watchlist: FilmItem[];
  canon: CanonFilm[];
  watchlistDetails?: Map<string, MovieDetails>;
  canonDetails?: Map<string, MovieDetails>;
}

interface NumericStats {
  mean: number;
  std: number;
}

/**
 * Local slug normalization keeps this module dependency-free, so its tests can
 * run directly under Node. Diary links carry `/<user>/film/<slug>/`; metadata
 * carries a bare slug.
 */
function normalizeFilmSlug(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";

  const filmPath = trimmed.match(/\/film\/([^/?#]+)/i);
  if (filmPath) return filmPath[1].toLowerCase();

  const bare = trimmed
    .replace(/^https?:\/\/letterboxd\.com\//i, "")
    .replace(/[?#].*$/, "")
    .replace(/^\/+|\/+$/g, "");

  if (!bare || bare.includes("/")) return "";
  return bare.toLowerCase();
}

function numericStats(values: number[]): NumericStats {
  if (values.length === 0) return { mean: 0, std: 1 };
  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance =
    values.reduce((sum, value) => sum + (value - mean) ** 2, 0) /
    values.length;
  return { mean, std: Math.sqrt(variance) || 1 };
}

function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

function ratingBySlug(profile: MapProfile): Map<string, number> {
  const ratings = new Map<string, number>();
  for (const entry of profile.recentActivity) {
    if (entry.rating === null || entry.rating === undefined) continue;
    const slug = normalizeFilmSlug(entry.link);
    // RSS is newest-first: keep the most recent rating for a rewatched film.
    if (slug && !ratings.has(slug)) ratings.set(slug, entry.rating);
  }
  return ratings;
}

function decadeOf(year: number | null): number | null {
  if (year === null || !Number.isFinite(year)) return null;
  return Math.floor(year / 10) * 10;
}

function decadeLabel(decade: number): string {
  return `${decade}s`;
}

function slugifyName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function nonEnglishLanguages(details: MovieDetails): string[] {
  return (details.languages ?? []).filter(
    (language) => language.toLowerCase() !== "english"
  );
}

function isNonEnglish(details: MovieDetails): boolean {
  return (
    (details.languages ?? []).length > 0 &&
    nonEnglishLanguages(details).length > 0
  );
}

function languageSummary(details: MovieDetails): string {
  const languages = nonEnglishLanguages(details);
  return languages.length > 0 ? languages.slice(0, 2).join(", ") : "non-English";
}

function ratedEnrichedFilms(
  profile: MapProfile,
  details: MovieDetails[]
): RatedFilm[] {
  const ratings = ratingBySlug(profile);
  const seen = new Set<string>();
  const rated: RatedFilm[] = [];

  for (const film of details) {
    const slug = normalizeFilmSlug(film.slug);
    if (!slug || seen.has(slug)) continue;
    const rating = ratings.get(slug);
    if (rating === undefined) continue;
    if ((film.genres ?? []).length === 0 || film.releaseYear === null) continue;

    seen.add(slug);
    rated.push({ details: film, rating });
  }

  return rated;
}

function signatureReasons(film: RatedFilm, rated: RatedFilm[]): string[] {
  const reasons: string[] = [];

  const genreCounts = new Map<string, number>();
  for (const entry of rated) {
    for (const genre of entry.details.genres ?? []) {
      genreCounts.set(genre, (genreCounts.get(genre) ?? 0) + 1);
    }
  }
  const topGenre = [...genreCounts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  )[0];
  if (topGenre && (film.details.genres ?? []).includes(topGenre[0])) {
    reasons.push(
      `${topGenre[0]} is the spine of this sample — ${topGenre[1]} of ${rated.length} rated films.`
    );
  }

  const decadeCounts = new Map<number, number>();
  for (const entry of rated) {
    const decade = decadeOf(entry.details.releaseYear);
    if (decade === null) continue;
    decadeCounts.set(decade, (decadeCounts.get(decade) ?? 0) + 1);
  }
  const topDecade = [...decadeCounts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0] - b[0]
  )[0];
  const filmDecade = decadeOf(film.details.releaseYear);
  if (topDecade && filmDecade === topDecade[0]) {
    reasons.push(
      `The ${decadeLabel(topDecade[0])} are your home decade — ${topDecade[1]} of ${rated.length} rated films.`
    );
  }

  if (film.rating >= 4.0) {
    const atLeastAsHigh = rated.filter(
      (entry) => entry.rating >= film.rating
    ).length;
    reasons.push(
      `You give it ${film.rating.toFixed(1)}★ — ${atLeastAsHigh} of ${rated.length} rated films score at least that high.`
    );
  }

  const runtimes = rated
    .map((entry) => entry.details.runtime)
    .filter((runtime): runtime is number => runtime !== null && runtime > 0);
  const typicalRuntime = median(runtimes);
  if (
    film.details.runtime !== null &&
    typicalRuntime !== null &&
    Math.abs(film.details.runtime - typicalRuntime) <= 15
  ) {
    reasons.push(
      `At ${film.details.runtime} min, it sits inside your usual runtime band (median ${Math.round(typicalRuntime)} min).`
    );
  }

  if (
    film.details.rating !== null &&
    Math.abs(film.details.rating - film.rating) >= 0.5
  ) {
    reasons.push(
      `Letterboxd averages ${film.details.rating.toFixed(2)}★; you give it ${film.rating.toFixed(1)}★.`
    );
  }

  if (reasons.length === 0) {
    reasons.push(
      `The closest match across ${rated.length} enriched, rated films.`
    );
  }

  return reasons.slice(0, 3);
}

/**
 * Finds the rated film closest to the weighted centroid of the user's taste.
 * Returns null below the 30-film threshold; a thin sample cannot support a
 * "signature film" claim.
 */
export function buildSignatureFilm(
  profile: MapProfile,
  details: MovieDetails[]
): SignatureFilm | null {
  const rated = ratedEnrichedFilms(profile, details);
  if (rated.length < MIN_SIGNATURE_FILMS) return null;

  const genreSet = new Set<string>();
  for (const entry of rated) {
    for (const genre of entry.details.genres ?? []) genreSet.add(genre);
  }
  const genres = [...genreSet].sort();

  const decadeStats = numericStats(
    rated
      .map((entry) => decadeOf(entry.details.releaseYear))
      .filter((decade): decade is number => decade !== null)
  );
  const runtimeStats = numericStats(
    rated
      .map((entry) => entry.details.runtime)
      .filter((runtime): runtime is number => runtime !== null && runtime > 0)
  );
  const communityStats = numericStats(
    rated
      .map((entry) => entry.details.rating)
      .filter((rating): rating is number => rating !== null)
  );

  const vector = (entry: RatedFilm): number[] => {
    const dimensions: number[] = genres.map((genre) =>
      (entry.details.genres ?? []).includes(genre) ? 1 : 0
    );

    const decade = decadeOf(entry.details.releaseYear);
    dimensions.push(
      decade === null ? 0 : (decade - decadeStats.mean) / decadeStats.std
    );

    dimensions.push(
      entry.details.runtime === null
        ? 0
        : (entry.details.runtime - runtimeStats.mean) / runtimeStats.std
    );

    dimensions.push(
      entry.details.rating === null
        ? 0
        : (entry.details.rating - communityStats.mean) / communityStats.std
    );

    return dimensions;
  };

  const vectors = rated.map(vector);
  const centroid = new Array<number>(vectors[0].length).fill(0);
  let totalWeight = 0;

  rated.forEach((entry, index) => {
    const weight = Math.min(1, Math.max(0.2, entry.rating / 5));
    totalWeight += weight;
    for (let dimension = 0; dimension < centroid.length; dimension++) {
      centroid[dimension] += vectors[index][dimension] * weight;
    }
  });

  if (totalWeight === 0) return null;
  for (let dimension = 0; dimension < centroid.length; dimension++) {
    centroid[dimension] /= totalWeight;
  }

  let best: { entry: RatedFilm; score: number } | null = null;

  for (let index = 0; index < rated.length; index++) {
    const entry = rated[index];
    const distance = Math.sqrt(
      vectors[index].reduce(
        (sum, value, dimension) =>
          sum + (value - centroid[dimension]) ** 2,
        0
      )
    );
    const score = Math.exp(-distance) * (entry.rating / 5);

    if (
      !best ||
      score > best.score ||
      (score === best.score && entry.rating > best.entry.rating) ||
      (score === best.score &&
        entry.rating === best.entry.rating &&
        entry.details.title.localeCompare(best.entry.details.title) < 0)
    ) {
      best = { entry, score };
    }
  }

  if (!best) return null;

  const signature = best.entry;
  return {
    slug: normalizeFilmSlug(signature.details.slug),
    title: signature.details.title,
    year: signature.details.releaseYear,
    posterUrl: signature.details.posterUrl,
    backdropUrl: signature.details.backdropUrl,
    userRating: signature.rating,
    reasons: signatureReasons(signature, rated),
    sampleSize: rated.length,
  };
}

function findMissingDecade(films: FilmItem[]): BlindSpot | null {
  if (films.length < MIN_DECADE_LIBRARY) return null;

  const years = films
    .map((film) => film.year)
    .filter(
      (year): year is number =>
        year !== null && Number.isFinite(year) && year >= 1870
    );
  if (years.length < MIN_DECADE_LIBRARY) return null;

  const decadeCounts = new Map<number, number>();
  for (const year of years) {
    const decade = decadeOf(year);
    if (decade === null) continue;
    decadeCounts.set(decade, (decadeCounts.get(decade) ?? 0) + 1);
  }

  const populated = [...decadeCounts.keys()].sort((a, b) => a - b);
  if (populated.length < 2) return null;

  const first = populated[0];
  const last = populated[populated.length - 1];
  let best: { decade: number; adjacent: number } | null = null;

  for (let decade = first + 10; decade < last; decade += 10) {
    if (decadeCounts.has(decade)) continue;

    const neighbours = [
      decade - 20,
      decade - 10,
      decade + 10,
      decade + 20,
    ].filter((neighbour) => decadeCounts.has(neighbour));
    if (neighbours.length === 0) continue;

    const adjacent = neighbours.reduce(
      (sum, neighbour) => sum + (decadeCounts.get(neighbour) ?? 0),
      0
    );

    if (!best || adjacent > best.adjacent) {
      best = { decade, adjacent };
    }
  }

  if (!best) return null;

  const label = decadeLabel(best.decade);
  return {
    kind: "decade",
    label: "The missing decade",
    target: label,
    evidence: `${years.length.toLocaleString(
      "en-US"
    )} films across ${populated.length} decades, but zero from the ${label}.`,
    sampleSize: null,
    fix: null,
    fallbackHref: `https://letterboxd.com/films/decade/${label}/`,
  };
}

function findLanguageBlindSpot(details: MovieDetails[]): BlindSpot | null {
  const withLanguages = details.filter(
    (film) => (film.languages ?? []).length > 0
  );
  if (withLanguages.length < MIN_LANGUAGE_SAMPLE) return null;

  const nonEnglish = withLanguages.filter(isNonEnglish);
  const share = nonEnglish.length / withLanguages.length;
  if (share >= 0.05) return null;

  const languageCounts = new Map<string, number>();
  for (const film of nonEnglish) {
    for (const language of nonEnglishLanguages(film)) {
      languageCounts.set(language, (languageCounts.get(language) ?? 0) + 1);
    }
  }
  const topLanguage = [...languageCounts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  )[0];

  const percentage = Math.round(share * 100);
  const evidence =
    nonEnglish.length === 0
      ? `In a ${withLanguages.length}-film sample across your library, none are non-English.`
      : `In a ${withLanguages.length}-film sample across your library, ${nonEnglish.length} are non-English${
          topLanguage ? `, mostly ${topLanguage[0]}` : ""
        } (${percentage}%).`;

  return {
    kind: "language",
    label: "The language bubble",
    target: topLanguage?.[0] ?? "",
    evidence,
    sampleSize: withLanguages.length,
    fix: null,
    fallbackHref: topLanguage
      ? `https://letterboxd.com/films/language/${slugifyName(topLanguage[0])}/`
      : null,
  };
}

function findUnfinishedDirector(
  profile: MapProfile,
  details: MovieDetails[]
): BlindSpot | null {
  const withDirectors = details.filter(
    (film) => (film.directors ?? []).length > 0
  );
  if (withDirectors.length < MIN_DIRECTOR_SAMPLE) return null;

  const directorCounts = new Map<string, number>();
  for (const film of withDirectors) {
    for (const director of film.directors ?? []) {
      directorCounts.set(director, (directorCounts.get(director) ?? 0) + 1);
    }
  }

  const ratings = ratingBySlug(profile);
  const candidates: Array<{
    details: MovieDetails;
    director: string;
    rating: number;
  }> = [];

  for (const film of withDirectors) {
    const rating = ratings.get(normalizeFilmSlug(film.slug));
    if (rating === undefined || rating < 4.0) continue;

    const unfinished = (film.directors ?? []).find(
      (director) => directorCounts.get(director) === 1
    );
    if (!unfinished) continue;

    candidates.push({ details: film, director: unfinished, rating });
  }

  if (candidates.length === 0) return null;

  candidates.sort(
    (a, b) =>
      b.rating - a.rating ||
      (b.details.rating ?? -1) - (a.details.rating ?? -1) ||
      a.details.title.localeCompare(b.details.title)
  );

  const pick = candidates[0];
  const year = pick.details.releaseYear;
  return {
    kind: "director",
    label: "The unfinished director",
    target: pick.director,
    evidence: `You gave ${pick.details.title}${
      year === null ? "" : ` (${year})`
    } ${pick.rating.toFixed(1)}★ and never watched another ${
      pick.director
    } film in this sample.`,
    sampleSize: withDirectors.length,
    fix: null,
    fallbackHref: `https://letterboxd.com/director/${slugifyName(
      pick.director
    )}/`,
  };
}

/**
 * Blind spots without fixes. Fix metadata is fetched separately so decade
 * cards (which need none) never trigger extra movie-page requests.
 */
export function findBlindSpots(
  profile: MapProfile,
  details: MovieDetails[]
): BlindSpot[] {
  const spots: BlindSpot[] = [];

  const decade = findMissingDecade(profile.films);
  if (decade) spots.push(decade);

  const language = findLanguageBlindSpot(details);
  if (language) spots.push(language);

  const director = findUnfinishedDirector(profile, details);
  if (director) spots.push(director);

  return spots.slice(0, MAX_BLIND_SPOTS);
}

function canonByRating(canon: CanonFilm[]): CanonFilm[] {
  return [...canon].sort(
    (a, b) =>
      (b.averageCircleRating ?? -1) - (a.averageCircleRating ?? -1) ||
      b.memberCount - a.memberCount ||
      a.title.localeCompare(b.title)
  );
}

function watchlistFix(film: FilmItem, note: string): BlindSpotFix {
  return {
    slug: normalizeFilmSlug(film.slug) || film.slug,
    title: film.name,
    year: film.year,
    posterUrl: film.posterUrl,
    source: "watchlist",
    note,
  };
}

function canonFix(
  canon: CanonFilm,
  context: FixContext,
  note: string
): BlindSpotFix {
  const queued = context.watchlist.find(
    (film) => normalizeFilmSlug(film.slug) === normalizeFilmSlug(canon.slug)
  );
  if (queued) {
    return watchlistFix(queued, "Already queued on your watchlist.");
  }

  return {
    slug: normalizeFilmSlug(canon.slug),
    title: canon.title,
    year: canon.year,
    posterUrl: canon.posterUrl,
    source: "circle",
    note,
  };
}

function findWatchlistMatch(
  context: FixContext,
  predicate: (details: MovieDetails) => boolean,
  preferred?: (details: MovieDetails) => boolean
): { film: FilmItem; details: MovieDetails } | null {
  let fallback: { film: FilmItem; details: MovieDetails } | null = null;

  for (const film of context.watchlist) {
    const details = context.watchlistDetails?.get(normalizeFilmSlug(film.slug));
    if (!details || !predicate(details)) continue;

    if (!fallback) fallback = { film, details };
    if (preferred?.(details)) return { film, details };
  }

  return fallback;
}

function findCanonMatch(
  context: FixContext,
  predicate: (details: MovieDetails) => boolean,
  preferred?: (details: MovieDetails) => boolean
): { canon: CanonFilm; details: MovieDetails } | null {
  let fallback: { canon: CanonFilm; details: MovieDetails } | null = null;

  for (const canon of canonByRating(context.canon)) {
    const details = context.canonDetails?.get(normalizeFilmSlug(canon.slug));
    if (!details || !predicate(details)) continue;

    if (!fallback) fallback = { canon, details };
    if (preferred?.(details)) return { canon, details };
  }

  return fallback;
}

function fixForDecade(
  spot: BlindSpot,
  context: FixContext
): BlindSpotFix | null {
  const decade = Number(spot.target.replace(/s$/, ""));
  if (!Number.isFinite(decade)) return null;

  const matches = (year: number | null) => decadeOf(year) === decade;

  const queued = context.watchlist.find((film) => matches(film.year));
  if (queued) return watchlistFix(queued, "On your watchlist.");

  const canon = canonByRating(context.canon).find((film) => matches(film.year));
  if (canon) {
    return canonFix(
      canon,
      context,
      `Seen by ${canon.memberCount} of ${canon.scannedCount} scanned diaries.`
    );
  }

  return null;
}

function fixForLanguage(
  spot: BlindSpot,
  context: FixContext
): BlindSpotFix | null {
  const target = spot.target.toLowerCase();
  const preferred = (details: MovieDetails) =>
    nonEnglishLanguages(details).some(
      (language) => language.toLowerCase() === target
    );

  const watchlist = findWatchlistMatch(context, isNonEnglish, preferred);
  if (watchlist) {
    return watchlistFix(
      watchlist.film,
      `On your watchlist — in ${languageSummary(watchlist.details)}.`
    );
  }

  const canon = findCanonMatch(context, isNonEnglish, preferred);
  if (canon) {
    return canonFix(
      canon.canon,
      context,
      `Seen by ${canon.canon.memberCount} of ${
        canon.canon.scannedCount
      } scanned diaries — in ${languageSummary(canon.details)}.`
    );
  }

  return null;
}

function fixForDirector(
  spot: BlindSpot,
  context: FixContext
): BlindSpotFix | null {
  const target = spot.target.toLowerCase();
  const directedBy = (details: MovieDetails) =>
    (details.directors ?? []).some(
      (director) => director.toLowerCase() === target
    );

  const watchlist = findWatchlistMatch(context, directedBy);
  if (watchlist) {
    return watchlistFix(
      watchlist.film,
      `On your watchlist — another ${spot.target}.`
    );
  }

  const canon = findCanonMatch(context, directedBy);
  if (canon) {
    return canonFix(
      canon.canon,
      context,
      `Seen by ${canon.canon.memberCount} of ${
        canon.canon.scannedCount
      } scanned diaries — another ${spot.target}.`
    );
  }

  return null;
}

/**
 * Attaches watchlist/circle fixes to already-computed blind spots.
 *
 * Watchlist candidates win over circle candidates; a canon film already on the
 * watchlist is reported as queued, not as a new circle discovery.
 */
export function attachBlindSpotFixes(
  spots: BlindSpot[],
  context: FixContext
): BlindSpot[] {
  return spots.map((spot) => {
    if (spot.fix) return spot;

    const fix =
      spot.kind === "decade"
        ? fixForDecade(spot, context)
        : spot.kind === "language"
          ? fixForLanguage(spot, context)
          : fixForDirector(spot, context);

    return { ...spot, fix };
  });
}
