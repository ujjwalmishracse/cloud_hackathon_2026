import { NextResponse } from "next/server";
import { databaseError } from "@/lib/api";
import { idSchema } from "@/lib/workload";
import { getScenario, deleteScenario } from "@/lib/scenarios";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
type Context = { params: Promise<{ id: string }> };
const invalid = () => NextResponse.json({ error: "Invalid scenario ID." }, { status: 400 });
const missing = () => NextResponse.json({ error: "Scenario not found." }, { status: 404 });
export async function GET(_request: Request, context: Context) {
  const { id } = await context.params;
  if (!idSchema.safeParse(id).success) return invalid();
  try {
    const scenario = await getScenario(id);
    return scenario ? NextResponse.json({ scenario }) : missing();
  } catch { return databaseError(); }
}
export async function DELETE(_request: Request, context: Context) {
  const { id } = await context.params;
  if (!idSchema.safeParse(id).success) return invalid();
  try {
    return await deleteScenario(id) ? NextResponse.json({ deleted: true }) : missing();
  } catch { return databaseError(); }
}
