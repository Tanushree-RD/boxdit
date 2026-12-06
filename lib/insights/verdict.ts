import type { Verdict } from "./types";

export interface VerdictInput {
  totalFilms: number;
  averageRating: number | null;
  favoriteDecade: string | null;
  favoriteGenre: string | null;
  diaryEntries: number;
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

  const headline =
    averageRating !== null && temperament
      ? `${subject}, ${temperament} at ${averageRating.toFixed(2)}★, with ${shelf}.`
      : `${subject} with ${shelf}.`;

  const basis = [
    `${formatCount(totalFilms)} films`,
    averageRating !== null ? `${averageRating.toFixed(2)}★ mean` : null,
    `${formatCount(diaryEntries)} diary entries`,
  ].filter((item): item is string => Boolean(item));

  return { headline, basis };
}
