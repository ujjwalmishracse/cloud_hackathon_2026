import { Pool } from "pg";

// This module is imported only by server routes and scripts.
const globalDb = globalThis as typeof globalThis & { cloudwisePool?: Pool };
export function getPool(): Pool {
  const url = process.env.DATABASE_URL;
  if (!url || url === "your_neon_connection_string") throw new Error("DATABASE_URL is not configured");
  if (!globalDb.cloudwisePool) {
    globalDb.cloudwisePool = new Pool({
      connectionString: url,
      max: 5,
      connectionTimeoutMillis: 8000,
      idleTimeoutMillis: 10000,
    });
  }
  return globalDb.cloudwisePool;
}
