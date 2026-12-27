import { execFileSync } from "node:child_process";
import { NextResponse } from "next/server";
import { getPool } from "./db";

function commitHash() {
  const configured = process.env.GIT_COMMIT_SHA || process.env.VERCEL_GIT_COMMIT_SHA;
  if (configured) return configured;
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"], timeout: 2000 }).trim();
  } catch { return null; }
}
export async function health() {
  let connected = false;
  try { await getPool().query("SELECT 1"); connected = true; } catch { /* Report status without exposing credentials. */ }
  return NextResponse.json({
    application: "ok", database: connected ? "connected" : "unavailable",
    roll_no: process.env.ROLL_NO || null, problem: 2, commit_hash: commitHash(),
  }, { status: connected ? 200 : 503, headers: { "Cache-Control": "no-store" } });
}
