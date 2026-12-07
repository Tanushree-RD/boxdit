import type {
  CanonFilm,
  CircleAnalysis,
  CircleDiaryEntry,
  CircleMember,
  CircleRank,
  SharedFilm,
  TasteTwin,
} from "./types";

/** A member needs at least this many shared ratings to be a twin/opposite. */
export const MIN_SHARED_FOR_TWIN = 4;
/** A member needs at least this many rated entries to join the averages. */
export const MIN_RATED_FOR_COMPARABLE = 3;
/** Below this many comparable members we do not publish a rank. */
export const MIN_COMPARABLE_FOR_RANK = 5;
/** A canon film must be logged by at least this many distinct members. */
export const MIN_CANON_MEMBERS = 2;
export const MAX_CANON_FILMS = 8;
/** Avoid presenting a near-identical member as someone's "opposite". */
const MIN_OPPOSITE_CONTRAST = 0.05;
const MIN_OPPOSITE_ALIGNMENT_GAP = 0.12;

export interface BuildCircleInput {
  /** The user's public diary entries (RSS window). */
  userEntries: CircleDiaryEntry[];
  /** Every film in the user's full library, plus diary-only watches. */
  userSeenSlugs: Iterable<string>;
  members: CircleMember[];
  totalFollowing: number;
}

type RatedEntry = CircleDiaryEntry & { rating: number };

function isRated(entry: CircleDiaryEntry): entry is RatedEntry {
  return entry.rating !== null;
}

function mean(values: number[]): number | null {
  if (values.length === 0) return null;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function median(values: number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 1) return sorted[middle];
  return (sorted[middle - 1] + sorted[middle]) / 2;
}

function ordinal(value: number): string {
  const mod100 = value % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${value}th`;
  switch (value % 10) {
    case 1:
      return `${value}st`;
    case 2:
      return `${value}nd`;
    case 3:
      return `${value}rd`;
    default:
      return `${value}th`;
  }
}

function toRatedMap(entries: CircleDiaryEntry[]): Map<string, RatedEntry> {
  const map = new Map<string, RatedEntry>();
  for (const entry of entries) {
    if (!entry.slug || !isRated(entry) || map.has(entry.slug)) continue;
    map.set(entry.slug, entry);
  }
  return map;
}

function matchMember(
  userRated: Map<string, RatedEntry>,
  member: CircleMember
): TasteTwin | null {
  const memberRated = toRatedMap(member.entries);
  if (memberRated.size === 0) return null;

  const sharedFilms: SharedFilm[] = [];
  let deltaSum = 0;
  let alignedCount = 0;

  for (const [slug, mine] of userRated) {
    const theirs = memberRated.get(slug);
    if (!theirs) continue;

    const delta = Math.abs(mine.rating - theirs.rating);
    deltaSum += delta;
    if (delta <= 0.5) alignedCount += 1;

    sharedFilms.push({
      slug,
      title: mine.title || theirs.title,
      year: mine.year ?? theirs.year,
      posterUrl: mine.posterUrl ?? theirs.posterUrl,
      yourRating: mine.rating,
      theirRating: theirs.rating,
    });
  }

  if (sharedFilms.length === 0) return null;

  const alignment = Math.min(
    Math.max(1 - deltaSum / sharedFilms.length / 4, 0),
    1
  );
  const score = alignment * Math.min(sharedFilms.length / 6, 1);

  sharedFilms.sort(
    (a, b) =>
      Math.abs(a.yourRating - a.theirRating) -
        Math.abs(b.yourRating - b.theirRating) ||
      a.title.localeCompare(b.title)
  );

  return {
    username: member.username,
    displayName: member.displayName || member.username,
    avatar: member.avatar,
    sharedCount: sharedFilms.length,
    alignedCount,
    alignment,
    score,
    sharedFilms: sharedFilms.slice(0, 3),
  };
}

function buildCanon(
  members: CircleMember[],
  seenSlugs: Set<string>,
  scannedCount: number
): CanonFilm[] {
  interface Accumulator {
    slug: string;
    title: string;
    year: number | null;
    posterUrl: string | null;
    members: Set<string>;
    ratings: number[];
  }

  const bySlug = new Map<string, Accumulator>();

  for (const member of members) {
    if (member.status !== "ok") continue;

    const memberSlugs = new Set<string>();
    for (const entry of member.entries) {
      if (!entry.slug || memberSlugs.has(entry.slug)) continue;
      memberSlugs.add(entry.slug);

      if (seenSlugs.has(entry.slug)) continue;

      let accumulator = bySlug.get(entry.slug);
      if (!accumulator) {
        accumulator = {
          slug: entry.slug,
          title: entry.title,
          year: entry.year,
          posterUrl: entry.posterUrl,
          members: new Set(),
          ratings: [],
        };
        bySlug.set(entry.slug, accumulator);
      }

      accumulator.members.add(member.username);
      if (entry.rating !== null) accumulator.ratings.push(entry.rating);
    }
  }

  return Array.from(bySlug.values())
    .filter((film) => film.members.size >= MIN_CANON_MEMBERS)
    .map((film) => ({
      slug: film.slug,
      title: film.title,
      year: film.year,
      posterUrl: film.posterUrl,
      memberCount: film.members.size,
      scannedCount,
      averageCircleRating: mean(film.ratings),
    }))
    .sort(
      (a, b) =>
        b.memberCount - a.memberCount ||
        (b.averageCircleRating ?? -1) - (a.averageCircleRating ?? -1) ||
        a.title.localeCompare(b.title)
    )
    .slice(0, MAX_CANON_FILMS);
}

/**
 * Pure computation of the Mirror section.
 *
 * Returns `null` when there is no circle at all or no member diary could be
 * read; the report then omits the section instead of inventing a comparison.
 */
export function buildCircleAnalysis(
  input: BuildCircleInput
): CircleAnalysis | null {
  const { userEntries, userSeenSlugs, members, totalFollowing } = input;
  if (members.length === 0) return null;

  const responded = members.filter((member) => member.status !== "error").length;
  if (responded === 0) return null;

  const userRated = toRatedMap(userEntries);
  const matches: TasteTwin[] = [];

  for (const member of members) {
    if (member.status !== "ok") continue;
    const match = matchMember(userRated, member);
    if (match) matches.push(match);
  }

  const eligible = matches.filter(
    (match) => match.sharedCount >= MIN_SHARED_FOR_TWIN
  );

  const ranked = [...eligible].sort(
    (a, b) =>
      b.score - a.score ||
      b.sharedCount - a.sharedCount ||
      a.username.localeCompare(b.username)
  );

  const twin = ranked[0] ?? null;

  let opposite: TasteTwin | null = null;
  if (eligible.length >= 2) {
    const lowest = [...eligible].sort(
      (a, b) =>
        a.score - b.score ||
        b.sharedCount - a.sharedCount ||
        a.username.localeCompare(b.username)
    )[0];

    if (
      lowest &&
      twin &&
      lowest.username !== twin.username &&
      twin.alignment - lowest.alignment >= MIN_OPPOSITE_ALIGNMENT_GAP &&
      twin.score - lowest.score >= MIN_OPPOSITE_CONTRAST
    ) {
      opposite = lowest;
    }
  }

  const closestOverlap = twin
    ? null
    : [...matches].sort(
        (a, b) =>
          b.sharedCount - a.sharedCount ||
          b.score - a.score ||
          a.username.localeCompare(b.username)
      )[0] ?? null;

  const seenSlugs = new Set(userSeenSlugs);
  for (const entry of userEntries) {
    if (entry.slug) seenSlugs.add(entry.slug);
  }

  const canon = buildCanon(members, seenSlugs, responded);

  const successful = members.filter((member) => member.status === "ok");
  const comparable = successful.filter(
    (member) =>
      member.entries.filter(isRated).length >= MIN_RATED_FOR_COMPARABLE
  );

  const circleRated = comparable.flatMap((member) =>
    member.entries.filter(isRated)
  );
  const memberMeans = comparable
    .map((member) => mean(member.entries.filter(isRated).map((entry) => entry.rating)))
    .filter((value): value is number => value !== null);

  const circleMean = mean(memberMeans);
  const circleMedianYear = median(
    circleRated
      .map((entry) => entry.year)
      .filter((year): year is number => year !== null)
  );
  const circleRewatchRate =
    circleRated.length > 0
      ? circleRated.filter((entry) => entry.rewatch).length / circleRated.length
      : null;

  const userRatedEntries = userEntries.filter(isRated);
  const userMean = mean(userRatedEntries.map((entry) => entry.rating));
  const userMedianYear = median(
    userRatedEntries
      .map((entry) => entry.year)
      .filter((year): year is number => year !== null)
  );
  const userRewatchRate =
    userRatedEntries.length > 0
      ? userRatedEntries.filter((entry) => entry.rewatch).length /
        userRatedEntries.length
      : null;

  let yourRank: CircleRank | null = null;
  if (userMean !== null && memberMeans.length >= MIN_COMPARABLE_FOR_RANK) {
    const higher = memberMeans.filter((value) => value > userMean + 1e-9).length;
    const position = higher + 1;
    const of = memberMeans.length + 1;
    yourRank = {
      label:
        position === 1
          ? "Most generous rater"
          : `${ordinal(position)} most generous rater`,
      position,
      of,
    };
  }

  return {
    totalFollowing,
    sampled: members.length,
    responded,
    twin,
    opposite,
    closestOverlap,
    canon,
    circleAverages: {
      meanRating: circleMean,
      medianYear: circleMedianYear,
      rewatchRate: circleRewatchRate,
      comparableMembers: comparable.length,
      ratedEntries: circleRated.length,
    },
    you: {
      meanRating: userMean,
      medianYear: userMedianYear,
      rewatchRate: userRewatchRate,
      ratedCount: userRatedEntries.length,
    },
    yourRank,
  };
}
