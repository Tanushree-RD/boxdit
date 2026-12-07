import { normalizeSlug } from "../movie";
import {
  scrapeRSS,
  type LetterboxdProfile,
  type RSSEntry,
  type UserSummary,
} from "../scraper";
import { CACHE_CONFIG, cacheLog, createCacheStore } from "../cache/config";
import type {
  CircleAnalysis,
  CircleDiaryEntry,
  CircleMember,
} from "../insights/types";
import { buildCircleAnalysis } from "../insights/circle";

const CIRCLE_NAMESPACE = "circle-rss:v2";
/** First page of the following list is all we scan in v1. */
export const MAX_CIRCLE_MEMBERS = 24;
const CONCURRENCY = 5;
const REQUEST_TIMEOUT_MS = 5000;

const circleStore = createCacheStore<CircleMember>(
  CIRCLE_NAMESPACE,
  CACHE_CONFIG.maxCircleEntries
);

function toDiaryEntry(entry: RSSEntry): CircleDiaryEntry | null {
  const slug = normalizeSlug(entry.link);
  if (!slug) return null;

  return {
    slug,
    title: entry.filmTitle?.trim() || entry.title,
    year: entry.filmYear,
    posterUrl: entry.posterUrl,
    rating: entry.rating,
    rewatch: entry.rewatch,
    watchedDate: entry.watchedDate,
  };
}

/** One entry per film, preferring a rated viewing when the diary has both. */
function dedupeDiaryEntries(entries: CircleDiaryEntry[]): CircleDiaryEntry[] {
  const bySlug = new Map<string, CircleDiaryEntry>();
  for (const entry of entries) {
    if (!entry.slug) continue;
    const existing = bySlug.get(entry.slug);
    if (!existing || (existing.rating === null && entry.rating !== null)) {
      bySlug.set(entry.slug, entry);
    }
  }
  return Array.from(bySlug.values());
}

interface MemberResult {
  member: CircleMember;
  cacheable: boolean;
}

async function fetchCircleMember(summary: UserSummary): Promise<MemberResult> {
  const username = summary.username;

  try {
    const rss = await scrapeRSS(username, { timeoutMs: REQUEST_TIMEOUT_MS });
    const entries = dedupeDiaryEntries(
      rss.entries
        .map(toDiaryEntry)
        .filter((entry): entry is CircleDiaryEntry => entry !== null)
    );

    return {
      member: {
        username,
        displayName: summary.displayName || username,
        avatar: summary.avatar,
        status: entries.length > 0 ? "ok" : "empty",
        entries,
      },
      cacheable: true,
    };
  } catch (error) {
    console.warn(
      `[circle] Could not read @${username}'s RSS: ${
        error instanceof Error ? error.message : String(error)
      }`
    );

    return {
      member: {
        username,
        displayName: summary.displayName || username,
        avatar: summary.avatar,
        status: "error",
        entries: [],
      },
      cacheable: false,
    };
  }
}

async function scanMembers(
  following: UserSummary[]
): Promise<CircleMember[]> {
  const usernames = following.map((summary) => summary.username);
  const cached = await circleStore.getMany(usernames);

  const byUsername = new Map<string, CircleMember>();
  const misses: UserSummary[] = [];

  for (const summary of following) {
    const hit = cached.get(summary.username);
    if (hit) {
      // Keep cached diary entries but refresh the display identity.
      byUsername.set(summary.username, {
        ...hit,
        displayName: summary.displayName || hit.displayName,
        avatar: summary.avatar ?? hit.avatar,
      });
    } else {
      misses.push(summary);
    }
  }

  const toCache: Array<[string, CircleMember]> = [];

  for (let i = 0; i < misses.length; i += CONCURRENCY) {
    const chunk = misses.slice(i, i + CONCURRENCY);
    const settled = await Promise.allSettled(chunk.map(fetchCircleMember));

    settled.forEach((result, index) => {
      const summary = chunk[index];

      if (result.status === "fulfilled") {
        byUsername.set(summary.username, result.value.member);
        if (result.value.cacheable) {
          toCache.push([summary.username, result.value.member]);
        }
        return;
      }

      console.warn(
        `[circle] Unexpected failure for @${summary.username}: ${
          result.reason instanceof Error
            ? result.reason.message
            : String(result.reason)
        }`
      );
      byUsername.set(summary.username, {
        username: summary.username,
        displayName: summary.displayName || summary.username,
        avatar: summary.avatar,
        status: "error",
        entries: [],
      });
    });
  }

  if (toCache.length > 0) {
    await circleStore.setMany(toCache, CACHE_CONFIG.circleTtlMs);
    cacheLog(
      `[circle] Cached ${toCache.length} member ${
        toCache.length === 1 ? "diary" : "diaries"
      }`
    );
  }

  return following
    .map((summary) => byUsername.get(summary.username))
    .filter((member): member is CircleMember => Boolean(member));
}

/**
 * Reads the public RSS diaries of the first 24 people the user follows and
 * computes the Mirror section. Never throws: a failed scan returns `null`.
 */
export async function getCircleAnalysis(
  profile: LetterboxdProfile
): Promise<CircleAnalysis | null> {
  try {
    const following = profile.following
      .filter(
        (summary) =>
          summary.username && summary.username !== profile.username
      )
      .slice(0, MAX_CIRCLE_MEMBERS);

    if (following.length === 0) {
      cacheLog("[circle] No following list available; skipping circle scan");
      return null;
    }

    const totalFollowing =
      profile.followingCount > 0
        ? profile.followingCount
        : profile.following.length;

    const members = await scanMembers(following);

    const userEntries = dedupeDiaryEntries(
      profile.recentActivity
        .map(toDiaryEntry)
        .filter((entry): entry is CircleDiaryEntry => entry !== null)
    );

    const userSeenSlugs = new Set<string>();
    for (const film of profile.films) {
      if (film.slug) userSeenSlugs.add(film.slug);
    }
    for (const entry of userEntries) {
      userSeenSlugs.add(entry.slug);
    }

    return buildCircleAnalysis({
      userEntries,
      userSeenSlugs,
      members,
      totalFollowing,
    });
  } catch (error) {
    console.warn(
      `[circle] Circle analysis failed for @${profile.username}: ${
        error instanceof Error ? error.message : String(error)
      }`
    );
    return null;
  }
}
