import type { CacheStore } from "./types";
import { FileCacheStore } from "./fileStore";

const HOUR_MS = 60 * 60 * 1000;

function readPositiveNumber(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

/**
 * Central cache configuration. TTLs can be overridden via environment
 * variables without touching code:
 *
 * - `PROFILE_CACHE_TTL_HOURS` (default: 24)
 * - `MOVIE_CACHE_TTL_HOURS`   (default: 720 = 30 days)
 * - `CIRCLE_CACHE_TTL_HOURS`  (default: 24)
 */
export const CACHE_CONFIG = {
  profileTtlMs:
    readPositiveNumber(process.env.PROFILE_CACHE_TTL_HOURS, 24) * HOUR_MS,
  movieTtlMs:
    readPositiveNumber(process.env.MOVIE_CACHE_TTL_HOURS, 24 * 30) * HOUR_MS,
  circleTtlMs:
    readPositiveNumber(process.env.CIRCLE_CACHE_TTL_HOURS, 24) * HOUR_MS,
  /** Upper bound on stored entries to keep the local database predictable. */
  maxProfileEntries: 500,
  maxMovieEntries: 50_000,
  maxCircleEntries: 10_000,
} as const;

/**
 * Store factory. Local deployments use a SQLite-backed store so movie
 * metadata and generated reports survive restarts. Change this single factory
 * to move to Redis/KV when the app leaves a single Node process.
 */
export function createCacheStore<T>(
  namespace: string,
  maxEntries?: number
): CacheStore<T> {
  return new FileCacheStore<T>(namespace, maxEntries);
}

export const isDevelopment = process.env.NODE_ENV !== "production";

/** Logs cache activity in development only. */
export function cacheLog(message: string): void {
  if (isDevelopment) {
    console.log(message);
  }
}
