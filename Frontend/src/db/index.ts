import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

export type AppDb = NodePgDatabase<typeof schema>;

declare global {
  var __kiaPgPool: Pool | undefined;
  var __kiaDb: AppDb | undefined;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

export function getDb(): AppDb {
  if (!isDatabaseConfigured()) {
    throw new Error(
      "DATABASE_URL is not configured. Set DATABASE_URL in .env to enable PostgreSQL CMS storage.",
    );
  }

  if (!globalThis.__kiaPgPool) {
    globalThis.__kiaPgPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }

  if (!globalThis.__kiaDb) {
    globalThis.__kiaDb = drizzle(globalThis.__kiaPgPool, { schema });
  }

  return globalThis.__kiaDb;
}

export async function checkDatabaseHealth(): Promise<{
  connected: boolean;
  error?: string;
}> {
  if (!isDatabaseConfigured()) {
    return { connected: false, error: "DATABASE_URL not set" };
  }
  try {
    const pool = globalThis.__kiaPgPool ?? new Pool({ connectionString: process.env.DATABASE_URL, connectionTimeoutMillis: 3000 });
    globalThis.__kiaPgPool = pool;
    await pool.query("SELECT 1");
    return { connected: true };
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : "Database unreachable",
    };
  }
}
