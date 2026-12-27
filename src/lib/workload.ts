import { z } from "zod";
import { cloudConfig as c } from "../config/cloudConfig";

const nonnegative = z.number().finite().min(0).max(1_000_000_000);
export const workloadSchema = z.object({
  scenarioName: z.string().trim().min(1).max(120),
  users: z.number().int().positive().max(1_000_000_000),
  storageGb: nonnegative,
  dataTransferGb: nonnegative,
  osControlRequired: z.boolean(),
  campusDataRequired: z.boolean(),
  trafficCurve: z.array(nonnegative).length(24),
  hostingPreference: z.enum(["managed", "subscription"]).default("managed"),
  sharedOrganizations: z.boolean().default(false),
});
export type Workload = z.infer<typeof workloadSchema>;
export const idSchema = z.uuid();
export const instances = (traffic: number, capacity: number) =>
  Math.max(c.minInstances, Math.ceil(traffic / (capacity * c.utilization)));

export function recommend(w: Workload) {
  const service = w.osControlRequired ? "IaaS" : w.hostingPreference === "subscription" ? "SaaS" : "PaaS";
  const deployment = w.campusDataRequired
    ? (Math.max(...w.trafficCurve) > c.onPrem.capacity * c.utilization ? "Hybrid" : "Private")
    : w.sharedOrganizations ? "Community" : "Public";
  const serviceReason = service === "IaaS" ? "OS control requires managing virtual machines."
    : service === "SaaS" ? "A subscription provides a managed application with minimal infrastructure work."
    : "Managed hosting reduces operating system maintenance.";
  const deploymentReason = deployment === "Hybrid" ? "Keep sensitive data on campus and use public capacity for peak workloads."
    : deployment === "Private" ? "Campus data stays on dedicated infrastructure."
    : deployment === "Community" ? "Participating organizations can share infrastructure and governance."
    : "Without a campus restriction, shared public infrastructure is suitable.";
  return { service, deployment, reason: serviceReason + " " + deploymentReason };
}

export function calculate(w: Workload) {
  const recommendation = recommend(w);
  const peak = Math.max(...w.trafficCurve);
  // Compare peak hourly compute prices with horizontal scaling. Prefer the smaller tier on ties.
  const vm = c.iaas.reduce((best, tier) =>
    instances(peak, tier.capacity) * tier.hourly < instances(peak, best.capacity) * best.hourly ? tier : best
  );
  const peakInstances = instances(peak, vm.capacity);
  const hourly = w.trafficCurve.map(t => instances(t, vm.capacity));
  const storage = w.storageGb * c.storagePerGb;
  const transfer = w.dataTransferGb * c.transferPerGb;
  const sum = (a: number[]) => a.reduce((x,y) => x+y, 0);
  const makeCost = (name: string, compute: number) => ({ name, compute, storage, transfer, total: compute + storage + transfer });
  const costs = [
    makeCost("On-demand IaaS", sum(hourly) * vm.hourly * c.daysPerMonth),
    makeCost("Reserved IaaS", peakInstances * vm.hourly * c.hoursPerMonth * (1 - c.reservedDiscount)),
    makeCost("PaaS", sum(w.trafficCurve.map(t => instances(t, c.paas.capacity))) * c.paas.hourly * c.daysPerMonth),
    makeCost("SaaS", w.users * c.saasPerUser),
    makeCost("On-premise", instances(peak, c.onPrem.capacity) * (c.onPrem.purchase / c.onPrem.amortizationMonths + c.onPrem.upkeep)),
  ];
  // Start with one VM. At each hour boundary apply the previous hour's requested capacity.
  let active = c.minInstances as number;
  const hours = w.trafficCurve.map((traffic, hour) => {
    const desired = hourly[hour];
    const capacity = active * vm.capacity;
    const row = { hour, traffic, desired, active, capacity, fixed: peakInstances, shortage: Math.max(0, traffic - capacity), unused: Math.max(0, capacity - traffic) };
    // Scale down at the next boundary as well. A scale-up takes one full hour.
    active = desired;
    return row;
  });
  const dynamicInstanceHours = sum(hours.map(h => h.active));
  const fixedInstanceHours = peakInstances * 24;
  const totalCapacity = sum(hours.map(h => h.capacity));
  const dynamicCost = dynamicInstanceHours * vm.hourly * c.daysPerMonth;
  const fixedCost = fixedInstanceHours * vm.hourly * c.daysPerMonth;
  const elasticity = {
    hours, peak, peakInstances, vmTier: vm.name, dynamicInstanceHours, fixedInstanceHours,
    wastePercent: totalCapacity ? sum(hours.map(h => h.unused)) / totalCapacity * 100 : 0,
    dynamicCost, fixedCost, saved: fixedCost - dynamicCost,
    breachHours: hours.filter(h => h.shortage > 0).map(h => h.hour),
  };
  return { recommendation, costs, elasticity };
}
export type Calculation = ReturnType<typeof calculate>;
export type Scenario = Workload & Calculation & { id: string; createdAt: string; updatedAt: string };
