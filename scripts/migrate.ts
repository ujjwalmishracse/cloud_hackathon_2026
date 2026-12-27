import "./env";
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { getPool } from "../src/lib/db";
import { Pool } from "pg";

async function migrate() {
  const directUrl = process.env.DATABASE_URL_UNPOOLED;
  const pool = directUrl ? new Pool({ connectionString: directUrl, max: 1, connectionTimeoutMillis: 10000 }) : getPool();
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(74209136)");
    await client.query("CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())");
    const files = (await readdir("migrations")).filter(f => f.endsWith(".sql")).sort();
    for (const file of files) {
      const applied = await client.query("SELECT 1 FROM schema_migrations WHERE name = $1", [file]);
      if (applied.rowCount) continue;
      await client.query(await readFile(join("migrations", file), "utf8"));
      await client.query("INSERT INTO schema_migrations (name) VALUES ($1)", [file]);
      console.log("Applied", file);
    }
    await client.query("COMMIT");
    console.log("Migrations are up to date.");
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally { client.release(); await pool.end(); }
}
migrate().catch(() => { console.error("Migration failed. Check DATABASE_URL, network access and database permissions."); process.exitCode = 1; });
