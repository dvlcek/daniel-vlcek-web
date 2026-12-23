import type { PoolConfig } from "pg";

/**
 * Neon's pooled endpoint (PgBouncer, host contains `-pooler`) rejects startup
 * parameters it cannot track, including `statement_timeout`, so sending one
 * there fails every connection. https://neon.com/docs/connect/connection-errors
 */
export function isPooledHost(connectionString: string): boolean {
  try { return new URL(connectionString).hostname.includes("-pooler"); } catch { return false; }
}

export function buildPoolConfig(connectionString: string): PoolConfig {
  return {
    connectionString,
    connectionTimeoutMillis: 5000,
    max: 5,
    idleTimeoutMillis: 30_000,
    // The Prisma adapter sends dates without an offset, so the server reads them in the
    // session time zone. Pooled sessions rely on the role/database default being UTC.
    ...(isPooledHost(connectionString) ? {} : { statement_timeout: 10_000, options: "-c TimeZone=UTC" }),
  };
}
