import type { ProfileAnalytics } from "../analytics";
import type { BlindSpot, SignatureFilm, Verdict } from "../insights/types";
import type { LetterboxdProfile } from "../scraper";

const GROQ_CHAT_URL = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_GROQ_MODEL = "openai/gpt-oss-120b";
const FALLBACK_GROQ_MODEL = "qwen/qwen3.8-27b";
const GROQ_TIMEOUT_MS = 14_000;

export interface GroqConfig {
  apiKey: string | null;
  model: string;
}

export function getGroqConfig(): GroqConfig {
  const apiKey = process.env.GROQ_API_KEY?.trim() || null;
  const model = process.env.GROQ_MODEL?.trim() || DEFAULT_GROQ_MODEL;
  return { apiKey, model };
}

export function isGroqConfigured(): boolean {
  return Boolean(getGroqConfig().apiKey);
}

interface GroqMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface GroqChatOptions {
  messages: GroqMessage[];
  jsonMode?: boolean;
  temperature?: number;
  maxTokens?: number;
}

interface GroqCompletionResult {
  content: string;
  model: string;
}

function isReasoningModel(model: string): boolean {
  return model.startsWith("openai/gpt-oss") || model.startsWith("qwen/");
}

async function callGroqModel(
  apiKey: string,
  model: string,
  options: GroqChatOptions
): Promise<GroqCompletionResult> {
  const body: Record<string, unknown> = {
    model,
    messages: options.messages,
    temperature: options.temperature ?? 0.4,
    max_completion_tokens: options.maxTokens ?? 1400,
  };

  if (options.jsonMode) {
    body.response_format = { type: "json_object" };
  }

  if (isReasoningModel(model)) {
    body.reasoning_effort = "low";
  }

  const response = await fetch(GROQ_CHAT_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(GROQ_TIMEOUT_MS),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "");
    throw new Error(
      `Groq API error (${response.status} on ${model}): ${errorText.slice(0, 200)}`
    );
  }

  const payload = (await response.json()) as {
    model?: string;
    choices?: Array<{ message?: { content?: string | null } }>;
  };

  const content = payload.choices?.[0]?.message?.content?.trim();
  if (!content) {
    throw new Error(`Groq returned empty content for ${model}`);
  }

  return { content, model: payload.model || model };
}

async function runGroqCompletion(
  options: GroqChatOptions
): Promise<GroqCompletionResult | null> {
  const { apiKey, model } = getGroqConfig();
  if (!apiKey) return null;

  try {
    return await callGroqModel(apiKey, model, options);
  } catch (primaryError) {
    if (model !== FALLBACK_GROQ_MODEL) {
      try {
        return await callGroqModel(apiKey, FALLBACK_GROQ_MODEL, options);
      } catch (fallbackError) {
        console.warn(
          "Groq fallback failed:",
          fallbackError instanceof Error ? fallbackError.message : String(fallbackError)
        );
      }
    }
    console.warn(
      "Groq primary failed:",
      primaryError instanceof Error ? primaryError.message : String(primaryError)
    );
    return null;
  }
}

export function buildProfileDossier(
  profile: LetterboxdProfile,
  analytics: ProfileAnalytics
) {
  const recentDiary = profile.recentActivity.slice(0, 15).map((entry) => ({
    title: entry.filmTitle || entry.title,
    year: entry.filmYear,
    rating: entry.rating,
    rewatch: entry.rewatch,
    watchedDate: entry.watchedDate || entry.pubDate,
    reviewExcerpt: entry.reviewText
      ? entry.reviewText.replace(/\s+/g, " ").trim().slice(0, 220)
      : null,
  }));

  const watchlistSample = profile.watchlist.slice(0, 18).map((film) => ({
    title: film.name,
    year: film.year,
  }));

  const circle = analytics.circle
    ? {
        totalFollowing: analytics.circle.totalFollowing,
        respondedDiaries: analytics.circle.responded,
        yourRank: analytics.circle.yourRank?.label ?? null,
        you: analytics.circle.you,
        circleAverages: analytics.circle.circleAverages,
        twin: analytics.circle.twin
          ? {
              username: analytics.circle.twin.username,
              displayName: analytics.circle.twin.displayName,
              alignmentPercent: Math.round(analytics.circle.twin.alignment * 100),
              sharedCount: analytics.circle.twin.sharedCount,
              sharedFilms: analytics.circle.twin.sharedFilms.map((film) => ({
                title: film.title,
                year: film.year,
                yourRating: film.yourRating,
                theirRating: film.theirRating,
              })),
            }
          : null,
        opposite: analytics.circle.opposite
          ? {
              username: analytics.circle.opposite.username,
              alignmentPercent: Math.round(analytics.circle.opposite.alignment * 100),
              sharedCount: analytics.circle.opposite.sharedCount,
            }
          : null,
        circleCanonMissingFromLibrary: analytics.circle.canon.slice(0, 8).map((film) => ({
          title: film.title,
          year: film.year,
          memberCount: film.memberCount,
          averageCircleRating: film.averageCircleRating,
        })),
      }
    : null;

  return {
    profile: {
      username: profile.username,
      displayName: profile.displayName,
      totalFilmsWatched: analytics.totalMoviesWatched,
    },
    ratings: {
      totalRatedDiaryEntries: analytics.ratings.totalRated,
      averageRating: analytics.ratings.averageRating,
      highestRatedMovie: analytics.ratings.highestRatedMovie
        ? {
            title: analytics.ratings.highestRatedMovie.filmTitle,
            year: analytics.ratings.highestRatedMovie.filmYear,
            rating: analytics.ratings.highestRatedMovie.rating,
          }
        : null,
      lowestRatedMovie: analytics.ratings.lowestRatedMovie
        ? {
            title: analytics.ratings.lowestRatedMovie.filmTitle,
            year: analytics.ratings.lowestRatedMovie.filmYear,
            rating: analytics.ratings.lowestRatedMovie.rating,
          }
        : null,
      distribution: analytics.ratings.distribution,
    },
    eras: {
      favoriteDecade: analytics.releaseYears.favoriteDecade,
      mostWatchedYear: analytics.releaseYears.mostWatchedYear,
      averageReleaseYear: analytics.releaseYears.averageReleaseYear,
      topDecades: analytics.releaseYears.decadeBreakdown.slice(0, 5),
    },
    runtime: analytics.runtimeStats,
    topGenres: analytics.genreStats.breakdown.slice(0, 6),
    topActors: analytics.actorStats.topActors.slice(0, 6),
    circle,
    signatureFilm: analytics.signatureFilm
      ? {
          title: analytics.signatureFilm.title,
          year: analytics.signatureFilm.year,
          userRating: analytics.signatureFilm.userRating,
          sampleSize: analytics.signatureFilm.sampleSize,
          factualReasons: analytics.signatureFilm.reasons,
        }
      : null,
    blindSpots: (analytics.blindSpots ?? []).map((spot) => ({
      kind: spot.kind,
      label: spot.label,
      target: spot.target,
      evidence: spot.evidence,
      sampleSize: spot.sampleSize,
      existingFix: spot.fix
        ? {
            title: spot.fix.title,
            year: spot.fix.year,
            source: spot.fix.source,
            note: spot.fix.note,
          }
        : null,
    })),
    recentDiary,
    watchlistSample,
  };
}

interface RawAiReportPayload {
  verdictHeadline?: unknown;
  signatureReasons?: unknown;
  blindSpotUpdates?: unknown;
}

function cleanLine(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.replace(/\s+/g, " ").trim();
  if (!normalized) return null;
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength - 1).trimEnd()}…`;
}

export interface AiEnrichedSections {
  verdict: Verdict;
  signatureFilm: SignatureFilm | null;
  blindSpots: BlindSpot[];
}

/**
 * Enhances the deterministic Verdict, Signature Film reasons, and Blind Spots
 * using Groq, strictly grounded in the scraped dossier. Never throws: falls
 * back cleanly to the provided deterministic sections on error or missing key.
 */
export async function enrichReportWithGroq(
  profile: LetterboxdProfile,
  analytics: ProfileAnalytics
): Promise<AiEnrichedSections> {
  const fallback: AiEnrichedSections = {
    verdict: {
      ...analytics.verdict,
      source: analytics.verdict.source ?? "template",
    },
    signatureFilm: analytics.signatureFilm ?? null,
    blindSpots: analytics.blindSpots ?? [],
  };

  if (!isGroqConfigured()) return fallback;

  const dossier = buildProfileDossier(profile, analytics);

  const systemPrompt = [
    "You are Boxdit's chief film critic and editorial analyst.",
    "Given a verified JSON dossier scraped from a user's public Letterboxd profile, write crisp, precise editorial copy.",
    "STRICT RULES:",
    "1. Use ONLY exact counts, averages, percentages, years, handles, and diary films present in the dossier. Never invent statistics, percentiles, or claim the user watched a film not listed in the dossier.",
    "2. Keep the tone understated, literary, and exact (magazine contact-sheet voice; no fluff, no hype, no emojis).",
    "3. Respond ONLY in valid JSON matching this schema:",
    "{",
    '  "verdictHeadline": "1-2 tight sentences (max 210 chars) summarizing their taste, rating temperament, signature/diary clue, and circle twin/rank if present.",',
    '  "signatureReasons": ["2 to 3 concise bullets (each max 150 chars) explaining why the signature film anchors their taste using real facts from the dossier."],',
    '  "blindSpotUpdates": [',
    "    {",
    '      "kind": "decade | language | director",',
    '      "evidence": "1-2 tight sentences (max 190 chars) preserving the exact sample count/decade/director from the dossier.",',
    '      "fixNote": "If existingFix is non-null, 1 concise sentence (max 140 chars) explaining why that watchlist/circle film fits.",',
    '      "aiPick": { "title": "Real film title addressing this blind spot", "year": 1995, "director": "Director Name", "why": "Max 130 chars explaining why it bridges their taste" }',
    "    }",
    "  ]",
    "}",
    "Only include aiPick when existingFix is null for that blind spot, and only recommend a real, well-known film that directly fits the blind spot target (decade, language, or director).",
  ].join("\n");

  const result = await runGroqCompletion({
    jsonMode: true,
    temperature: 0.4,
    maxTokens: 1600,
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: JSON.stringify(dossier) },
    ],
  });

  if (!result) return fallback;

  let parsed: RawAiReportPayload;
  try {
    parsed = JSON.parse(result.content) as RawAiReportPayload;
  } catch {
    return fallback;
  }

  const aiHeadline = cleanLine(parsed.verdictHeadline, 225);
  const verdict: Verdict = aiHeadline
    ? {
        headline: aiHeadline,
        basis: analytics.verdict.basis,
        source: "ai",
        model: result.model,
      }
    : fallback.verdict;

  let signatureFilm = fallback.signatureFilm;
  if (signatureFilm && Array.isArray(parsed.signatureReasons)) {
    const cleanedReasons = parsed.signatureReasons
      .map((item) => cleanLine(item, 175))
      .filter((item): item is string => Boolean(item))
      .slice(0, 3);
    if (cleanedReasons.length >= 2) {
      signatureFilm = {
        ...signatureFilm,
        reasons: cleanedReasons,
      };
    }
  }

  let blindSpots = fallback.blindSpots;
  if (blindSpots.length > 0 && Array.isArray(parsed.blindSpotUpdates)) {
    const updatesByKind = new Map<string, Record<string, unknown>>();
    for (const raw of parsed.blindSpotUpdates) {
      if (raw && typeof raw === "object" && "kind" in raw) {
        const entry = raw as Record<string, unknown>;
        if (typeof entry.kind === "string") {
          updatesByKind.set(entry.kind, entry);
        }
      }
    }

    blindSpots = blindSpots.map((spot) => {
      const update = updatesByKind.get(spot.kind);
      if (!update) return spot;

      const updatedEvidence = cleanLine(update.evidence, 210) ?? spot.evidence;
      let updatedFix = spot.fix;
      if (updatedFix) {
        const updatedNote = cleanLine(update.fixNote, 160);
        if (updatedNote) {
          updatedFix = { ...updatedFix, note: updatedNote };
        }
      }

      let aiPick = spot.aiPick ?? null;
      if (!updatedFix && update.aiPick && typeof update.aiPick === "object") {
        const rawPick = update.aiPick as Record<string, unknown>;
        const title = cleanLine(rawPick.title, 80);
        const director = cleanLine(rawPick.director, 60);
        const why = cleanLine(rawPick.why, 150);
        const rawYear =
          typeof rawPick.year === "number" &&
          Number.isFinite(rawPick.year) &&
          rawPick.year >= 1888 &&
          rawPick.year <= 2030
            ? Math.round(rawPick.year)
            : null;
        if (title && director && why) {
          aiPick = { title, year: rawYear, director, why };
        }
      }

      return {
        ...spot,
        evidence: updatedEvidence,
        fix: updatedFix,
        aiPick,
      };
    });
  }

  return { verdict, signatureFilm, blindSpots };
}

export interface AskProfileInput {
  profile: LetterboxdProfile;
  analytics: ProfileAnalytics;
  question: string;
  history?: Array<{ role: "user" | "assistant"; text: string }>;
}

export interface AskProfileAnswer {
  answer: string;
  model: string;
}

/**
 * Answers a user's question about a scraped Letterboxd profile using Groq,
 * strictly bounded to the facts and films in the cached dossier.
 */
export async function answerProfileQuestion({
  profile,
  analytics,
  question,
  history = [],
}: AskProfileInput): Promise<AskProfileAnswer> {
  if (!isGroqConfigured()) {
    throw new Error("GROQ_API_KEY is not configured.");
  }

  const dossier = buildProfileDossier(profile, analytics);

  const systemPrompt = [
    `You are Boxdit's film analyst answering questions about @${profile.username} (${profile.displayName})'s Letterboxd profile.`,
    "You have their verified scraped dossier below in JSON.",
    "RULES:",
    "1. Give precise, direct, specific answers citing their actual films, star ratings, review snippets, genres, decades, runtime, taste twin, or watchlist from the dossier.",
    "2. If asked for film recommendations, first check their watchlistSample or circleCanonMissingFromLibrary if relevant, then suggest concrete real films that directly bridge their taste and blind spots.",
    "3. Never invent numbers, stats, or claim they rated a film unless it appears in the dossier. Be transparent if a question asks about something outside the public sample/RSS window.",
    "4. Keep answers tight, readable, and concise (2-5 sentences or a short plain-text list using '•' or '1.'). Do NOT use markdown formatting like **bold**, *italic*, headings, or tables.",
    "",
    `VERIFIED PROFILE DOSSIER:\n${JSON.stringify(dossier)}`,
  ].join("\n");

  const priorMessages: GroqMessage[] = history
    .slice(-4)
    .filter((item) => item.text.trim().length > 0)
    .map((item) => ({
      role: item.role,
      content: item.text.trim().slice(0, 600),
    }));

  const result = await runGroqCompletion({
    jsonMode: false,
    temperature: 0.45,
    maxTokens: 900,
    messages: [
      { role: "system", content: systemPrompt },
      ...priorMessages,
      { role: "user", content: question.trim().slice(0, 500) },
    ],
  });

  if (!result) {
    throw new Error("Could not reach Groq AI right now. Please try again.");
  }

  return {
    answer: result.content,
    model: result.model,
  };
}
