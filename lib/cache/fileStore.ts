import { mkdirSync } from "node:fs";
import { join } from "node:path";
import type { CacheStore } from "./types";
import { MemoryCacheStore } from "./memoryStore";

interface SqliteStatement {
  run(...params: unknown[]): { changes: number | bigint; lastInsertRowid: number | bigint };
  get(...params: unknown[]): Record<string, unknown> | undefined;
  all(...params: unknown[]): Record<string, unknown>[];
}

interface SqliteDatabase {
  exec(sql: string): void;
  prepare(sql: string): SqliteStatement;
}

interface DbBundle {
  db: SqliteDatabase;
  get: SqliteStatement;
  set: SqliteStatement;
  remove: SqliteStatement;
  clear: SqliteStatement;
  count: SqliteStatement;
  trim: SqliteStatement;
}

type GlobalWithCacheDb = typeof globalThis & {
  __boxditSqliteDb?: Promise<DbBundle | null>;
};

function log(message: string): void {
  if (process.env.NODE_ENV !== "production") {
    console.log(message);
  }
}

async function openDatabase(): Promise<DbBundle | null> {
  try {
    const { DatabaseSync } = await import("node:sqlite");
    const cacheDir = process.env.BOXDIT_CACHE_DIR || join(process.cwd(), ".cache");
    mkdirSync(cacheDir, { recursive: true });

    const db = new DatabaseSync(join(cacheDir, "boxdit.sqlite"));
    db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA busy_timeout = 5000;
      CREATE TABLE IF NOT EXISTS cache_entries (
        namespace TEXT NOT NULL,
        key TEXT NOT NULL,
        value TEXT NOT NULL,
        expires_at INTEGER NOT NULL,
        PRIMARY KEY (namespace, key)
      );
      CREATE INDEX IF NOT EXISTS idx_cache_entries_expiry
        ON cache_entries (expires_at);
    `);

    const get = db.prepare(
      "SELECT value FROM cache_entries WHERE namespace = ? AND key = ? AND expires_at > ?"
    );
    const set = db.prepare(`
      INSERT INTO cache_entries (namespace, key, value, expires_at)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(namespace, key) DO UPDATE SET
        value = excluded.value,
        expires_at = excluded.expires_at
    `);
    const remove = db.prepare(
      "DELETE FROM cache_entries WHERE namespace = ? AND key = ?"
    );
    const clear = db.prepare(
      "DELETE FROM cache_entries WHERE namespace = ?"
    );
    const count = db.prepare(
      "SELECT COUNT(*) AS total FROM cache_entries WHERE namespace = ?"
    );
    const trim = db.prepare(`
      DELETE FROM cache_entries
      WHERE rowid IN (
        SELECT rowid FROM cache_entries
        WHERE namespace = ?
        ORDER BY expires_at ASC
        LIMIT ?
      )
    `);

    // Best-effort cleanup of entries that expired while the process was down.
    db.prepare("DELETE FROM cache_entries WHERE expires_at <= ?").run(Date.now());

    const bundle: DbBundle = { db, get, set, remove, clear, count, trim };
    cacheLog("✓ Persistent SQLite cache ready");
    return bundle;
  } catch (error) {
    log(
      `[cache] Persistent SQLite cache unavailable; falling back to memory. ${
        error instanceof Error ? error.message : String(error)
      }`
    );
    return null;
  }
}

function cacheLog(message: string): void {
  log(`[cache] ${message}`);
}

function getDatabase(): Promise<DbBundle | null> {
  const globalCache = globalThis as GlobalWithCacheDb;
  if (!globalCache.__boxditSqliteDb) {
    globalCache.__boxditSqliteDb = openDatabase();
  }
  return globalCache.__boxditSqliteDb;
}

/**
 * SQLite-backed cache store.
 *
 * Values are stored as JSON under a (namespace, key) pair with an absolute
 * expiry timestamp. The database lives in `.cache/boxdit.sqlite` (ignored by
 * git) and survives dev-server restarts. If SQLite cannot be loaded, the store
 * transparently falls back to an in-process memory store.
 */
export class FileCacheStore<T> implements CacheStore<T> {
  private memory: MemoryCacheStore<T> | null = null;
  private forceMemory = false;

  constructor(
    private readonly namespace: string,
    private readonly maxEntries: number = Infinity
  ) {}

  private getMemory(): MemoryCacheStore<T> {
    if (!this.memory) {
      this.memory = new MemoryCacheStore<T>(this.maxEntries);
    }
    return this.memory;
  }

  private decode(raw: unknown): T | null {
    if (typeof raw !== "string") return null;
    try {
      return JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  private prune(bundle: DbBundle): void {
    if (!Number.isFinite(this.maxEntries)) return;

    const row = bundle.count.get(this.namespace);
    const total = Number(row?.total ?? 0);
    if (total > this.maxEntries) {
      bundle.trim.run(this.namespace, total - this.maxEntries);
    }
  }

  async get(key: string): Promise<T | null> {
    if (this.forceMemory) return this.getMemory().get(key);

    const bundle = await getDatabase();
    if (!bundle) return this.getMemory().get(key);

    try {
      const row = bundle.get.get(this.namespace, key, Date.now());
      return row ? this.decode(row.value) : null;
    } catch (error) {
      this.forceMemory = true;
      cacheLog(
        `get failed for ${this.namespace}/${key}; using memory. ${
          error instanceof Error ? error.message : String(error)
        }`
      );
      return this.getMemory().get(key);
    }
  }

  async getMany(keys: string[]): Promise<Map<string, T>> {
    if (this.forceMemory) return this.getMemory().getMany(keys);

    const bundle = await getDatabase();
    if (!bundle) return this.getMemory().getMany(keys);

    const now = Date.now();
    const result = new Map<string, T>();

    try {
      for (const key of keys) {
        const row = bundle.get.get(this.namespace, key, now);
        if (!row) continue;

        const value = this.decode(row.value);
        if (value !== null) result.set(key, value);
      }
      return result;
    } catch (error) {
      this.forceMemory = true;
      cacheLog(
        `getMany failed for ${this.namespace}; using memory. ${
          error instanceof Error ? error.message : String(error)
        }`
      );
      return this.getMemory().getMany(keys);
    }
  }

  async set(key: string, value: T, ttlMs: number): Promise<void> {
    if (this.forceMemory) return this.getMemory().set(key, value, ttlMs);

    const bundle = await getDatabase();
    if (!bundle) return this.getMemory().set(key, value, ttlMs);

    try {
      bundle.set.run(
        this.namespace,
        key,
        JSON.stringify(value),
        Date.now() + ttlMs
      );
    } catch (error) {
      this.forceMemory = true;
      cacheLog(
        `set failed for ${this.namespace}/${key}; using memory. ${
          error instanceof Error ? error.message : String(error)
        }`
      );
      await this.getMemory().set(key, value, ttlMs);
    }
  }

  async setMany(entries: Array<[string, T]>, ttlMs: number): Promise<void> {
    if (entries.length === 0) return;

    if (this.forceMemory) return this.getMemory().setMany(entries, ttlMs);

    const bundle = await getDatabase();
    if (!bundle) return this.getMemory().setMany(entries, ttlMs);

    const expiresAt = Date.now() + ttlMs;
    try {
      bundle.db.exec("BEGIN IMMEDIATE");
      try {
        for (const [key, value] of entries) {
          bundle.set.run(this.namespace, key, JSON.stringify(value), expiresAt);
        }
        bundle.db.exec("COMMIT");
      } catch (error) {
        try {
          bundle.db.exec("ROLLBACK");
        } catch {
          // The transaction may already be closed; preserve the original error.
        }
        throw error;
      }

      try {
        this.prune(bundle);
      } catch (error) {
        cacheLog(
          `prune failed for ${this.namespace}. ${
            error instanceof Error ? error.message : String(error)
          }`
        );
      }
    } catch (error) {
      this.forceMemory = true;
      cacheLog(
        `setMany failed for ${this.namespace}; using memory. ${
          error instanceof Error ? error.message : String(error)
        }`
      );
      await this.getMemory().setMany(entries, ttlMs);
    }
  }

  async delete(key: string): Promise<void> {
    if (this.forceMemory) return this.getMemory().delete(key);

    const bundle = await getDatabase();
    if (!bundle) return this.getMemory().delete(key);

    try {
      bundle.remove.run(this.namespace, key);
    } catch (error) {
      this.forceMemory = true;
      cacheLog(
        `delete failed for ${this.namespace}/${key}; using memory. ${
          error instanceof Error ? error.message : String(error)
        }`
      );
      await this.getMemory().delete(key);
    }
  }

  async clear(): Promise<void> {
    if (this.forceMemory) return this.getMemory().clear();

    const bundle = await getDatabase();
    if (!bundle) return this.getMemory().clear();

    try {
      bundle.clear.run(this.namespace);
    } catch (error) {
      this.forceMemory = true;
      cacheLog(
        `clear failed for ${this.namespace}; using memory. ${
          error instanceof Error ? error.message : String(error)
        }`
      );
      await this.getMemory().clear();
    }
  }
}
