import type { BlindSpot, CircleRank, TasteTwin, Verdict } from "./types";

export interface VerdictInput {
  totalFilms: number;
  averageRating: number | null;
  favoriteDecade: string | null;
  favoriteGenre: string | null;
  diaryEntries: number;
  topBlindSpot?: BlindSpot | null;
  twin?: TasteTwin | null;
  yourRank?: CircleRank | null;
  /** Circle diaries successfully read. */
  scannedMembers?: number;
}

function ratingTemperament(averageRating: number | null): string | null {
  if (averageRating === null) return null;
  if (averageRating >= 4.0) return "generous";
  if (averageRating >= 3.5) return "warm";
  if (averageRating >= 3.0) return "balanced";
  if (averageRating >= 2.5) return "exacting";
  return "severe";
}

function formatCount(value: number): string {
  return value.toLocaleString("en-US");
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

/**
 * Deterministic, template-based verdict built only from scraped facts.
 *
 * No LLM, no invented percentile, no random archetype. If the data is thin,
 * the sentence says less instead of pretending to know more.
 */
export function generateVerdict(input: VerdictInput): Verdict {
  const {
    totalFilms,
    averageRating,
    favoriteDecade,
    favoriteGenre,
    diaryEntries,
    topBlindSpot,
    twin,
    yourRank,
    scannedMembers,
  } = input;

  const traits: string[] = [];
  if (favoriteDecade) traits.push(`${favoriteDecade}-leaning`);
  if (favoriteGenre) traits.push(`${favoriteGenre.toLowerCase()}-minded`);

  const subject =
    traits.length > 0 ? `A ${traits.join(", ")} viewer` : "A viewer";
  const shelf =
    totalFilms > 0
      ? `${formatCount(totalFilms)} films on the shelf`
      : "an empty shelf";
  const temperament = ratingTemperament(averageRating);

  const base =
    averageRating !== null && temperament
      ? `${subject}, ${temperament} at ${averageRating.toFixed(2)}★, with ${shelf}`
      : `${subject} with ${shelf}`;

  const twinClause =
    twin && twin.sharedCount >= 4 && twin.alignment >= 0.6
      ? `${Math.round(twin.alignment * 100)}% aligned with @${twin.username} over ${twin.sharedCount} shared ratings`
      : null;

  const rankClause =
    !twinClause && yourRank && yourRank.position <= 3
      ? `${yourRank.label.toLowerCase()} among ${yourRank.of} comparable diaries`
      : null;

  const circleClause = twinClause ?? rankClause;
  const headline = circleClause ? `${base} — and ${circleClause}.` : `${base}.`;

  const basis = [
    `${formatCount(totalFilms)} films`,
    averageRating !== null ? `${averageRating.toFixed(2)}★ mean` : null,
    `${formatCount(diaryEntries)} diary entries`,
  ].filter((item): item is string => Boolean(item));

  if (scannedMembers && scannedMembers > 0) {
    basis.push(
      `${formatCount(scannedMembers)} circle ${
        scannedMembers === 1 ? "diary" : "diaries"
      }`
    );
  }

  if (yourRank) {
    basis.push(
      `${ordinal(yourRank.position)} of ${yourRank.of} on generosity`
    );
  }

  if (topBlindSpot) {
    basis.push(`Blind spot: ${topBlindSpot.label}`);
  }

  return { headline, basis };
}
