import { NextResponse } from "next/server";
import { createScenarioResponse, databaseError } from "@/lib/api";
import { listScenarios } from "@/lib/scenarios";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const POST = createScenarioResponse;
export async function GET() {
  try { return NextResponse.json({ scenarios: await listScenarios() }); }
  catch { return databaseError(); }
}
