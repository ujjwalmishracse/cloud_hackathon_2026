import "./env";
import { getPool } from "../src/lib/db";
async function check() {
  const pool = getPool();
  try {
    await pool.query("SELECT 1");
    console.log("PostgreSQL connection successful.");
  } finally { await pool.end(); }
}
check().catch(() => { console.error("Database connection failed. Check DATABASE_URL and network access."); process.exitCode = 1; });
