import { randomUUID } from "node:crypto";
import { getPool } from "./db";
import { calculate, type Scenario, type Workload } from "./workload";

type Row = Record<string, unknown>;
function fromRow(r: Row): Scenario {
  return {
    id: String(r.id), scenarioName: String(r.scenario_name), users: Number(r.users),
    storageGb: Number(r.storage_gb), dataTransferGb: Number(r.data_transfer_gb),
    osControlRequired: Boolean(r.os_control_required), campusDataRequired: Boolean(r.campus_data_required),
    trafficCurve: r.traffic_curve as Scenario["trafficCurve"],
    hostingPreference: r.hosting_preference as Scenario["hostingPreference"],
    sharedOrganizations: Boolean(r.shared_organizations),
    recommendation: { service: String(r.recommended_service_model), deployment: String(r.recommended_deployment_model), reason: String(r.recommendation_reason) },
    costs: r.cost_breakdown as Scenario["costs"], elasticity: r.elasticity_results as Scenario["elasticity"],
    createdAt: new Date(r.created_at as Date).toISOString(), updatedAt: new Date(r.updated_at as Date).toISOString(),
  };
}
export async function saveScenario(w: Workload) {
  const result = calculate(w);
  const { rows } = await getPool().query(
    `INSERT INTO scenarios (id, scenario_name, users, storage_gb, data_transfer_gb, os_control_required,
      campus_data_required, traffic_curve, hosting_preference, shared_organizations, recommended_service_model,
      recommended_deployment_model, recommendation_reason, cost_breakdown, elasticity_results)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8::jsonb,$9,$10,$11,$12,$13,$14::jsonb,$15::jsonb) RETURNING *`,
    [randomUUID(), w.scenarioName, w.users, w.storageGb, w.dataTransferGb, w.osControlRequired,
      w.campusDataRequired, JSON.stringify(w.trafficCurve), w.hostingPreference, w.sharedOrganizations,
      result.recommendation.service, result.recommendation.deployment, result.recommendation.reason,
      JSON.stringify(result.costs), JSON.stringify(result.elasticity)]
  );
  return fromRow(rows[0]);
}
export async function listScenarios() {
  const { rows } = await getPool().query("SELECT * FROM scenarios ORDER BY created_at DESC");
  return rows.map(fromRow);
}
export async function getScenario(id: string) {
  const { rows } = await getPool().query("SELECT * FROM scenarios WHERE id = $1", [id]);
  return rows[0] ? fromRow(rows[0]) : null;
}
export async function deleteScenario(id: string) {
  const result = await getPool().query("DELETE FROM scenarios WHERE id = $1 RETURNING id", [id]);
  return result.rowCount === 1;
}
