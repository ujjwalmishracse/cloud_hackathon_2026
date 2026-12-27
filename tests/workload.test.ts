import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate, instances, recommend, workloadSchema } from "../src/lib/workload";
import { cloudConfig as c, templates } from "../src/config/cloudConfig";

const valid = {
  scenarioName: "Campus portal", users: 800, storageGb: 10, dataTransferGb: 20,
  osControlRequired: false, campusDataRequired: false, trafficCurve: Array(24).fill(50),
  hostingPreference: "managed" as const, sharedOrganizations: false,
};
test("templates and input validation", () => {
  for (const curve of Object.values(templates)) assert.equal(curve.length, 24);
  assert.ok(workloadSchema.safeParse(valid).success);
  for (const bad of [{scenarioName:""}, {users:-1}, {users:1.5}, {storageGb:-1}, {dataTransferGb:-1},
    {trafficCurve:Array(23).fill(1)}, {trafficCurve:Array(25).fill(1)}, {trafficCurve:[-1,...Array(23).fill(1)]}])
    assert.equal(workloadSchema.safeParse({...valid,...bad}).success, false);
  assert.equal(workloadSchema.safeParse({}).success, false);
});
test("recommendation rules", () => {
  assert.equal(recommend({...valid,osControlRequired:true}).service, "IaaS");
  assert.equal(recommend(valid).service, "PaaS");
  assert.equal(recommend({...valid,hostingPreference:"subscription"}).service, "SaaS");
  assert.equal(recommend({...valid,campusDataRequired:true}).deployment, "Private");
  assert.equal(recommend({...valid,campusDataRequired:true,trafficCurve:Array(24).fill(300)}).deployment, "Hybrid");
  assert.equal(recommend({...valid,sharedOrganizations:true}).deployment, "Community");
  assert.equal(recommend(valid).deployment, "Public");
});
test("cost components and rate card", () => {
  const r = calculate(valid);
  assert.equal(r.costs.length, 5);
  assert.equal(r.costs[0].compute, 24 * c.iaas[0].hourly * c.daysPerMonth);
  assert.equal(r.costs[1].compute, c.iaas[0].hourly * c.hoursPerMonth * (1-c.reservedDiscount));
  assert.equal(r.costs[2].compute, 24 * c.paas.hourly * c.daysPerMonth);
  assert.equal(r.costs[3].compute, valid.users * c.saasPerUser);
  assert.equal(r.costs[4].compute, c.onPrem.purchase/c.onPrem.amortizationMonths+c.onPrem.upkeep);
  for (const cost of r.costs) assert.equal(cost.total, cost.compute + 10*c.storagePerGb + 20*c.transferPerGb);
  const zero = calculate({...valid,storageGb:0,dataTransferGb:0,trafficCurve:Array(24).fill(0)});
  assert.equal(zero.costs[0].storage, 0);
  assert.equal(zero.costs[0].transfer, 0);
  assert.equal(instances(0,100), 1);
  assert.ok(calculate({...valid,trafficCurve:Array(24).fill(10000)}).costs[0].compute > r.costs[0].compute);
});
test("one-hour delay exposes breaches and records dynamic capacity", () => {
  const curve = Array(24).fill(10); curve[1] = 500;
  const e = calculate({...valid,trafficCurve:curve}).elasticity;
  assert.equal(e.hours[0].active, 1);
  assert.equal(e.hours[1].active, 1);
  assert.ok(e.breachHours.includes(1));
  assert.equal(e.hours[2].active, e.hours[1].desired);
  assert.equal(e.hours[3].active, 1);
  assert.equal(e.saved, e.fixedCost-e.dynamicCost);
  assert.ok(e.wastePercent >= 0 && e.wastePercent <= 100);
});
