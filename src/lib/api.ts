import { NextResponse } from "next/server";
import { workloadSchema } from "./workload";
import { saveScenario } from "./scenarios";

export function databaseError() {
  // Never return driver messages, which can contain connection details.
  return NextResponse.json({ error: "Database unavailable. Check DATABASE_URL and run the migrations." }, { status: 503 });
}
export async function createScenarioResponse(request: Request) {
  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ error: "Request body must be valid JSON." }, { status: 400 }); }
  const parsed = workloadSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid workload.", details: parsed.error.issues.map(i => ({ field: i.path.join("."), message: i.message })) }, { status: 400 });
  try {
    const scenario = await saveScenario(parsed.data);
    return NextResponse.json({ scenario, costBreakdown: scenario.costs }, { status: 201 });
  } catch { return databaseError(); }
}
