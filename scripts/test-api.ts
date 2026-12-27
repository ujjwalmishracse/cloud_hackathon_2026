import { spawn, type ChildProcess } from "node:child_process";
import { randomUUID } from "node:crypto";
import { createServer } from "node:net";
import assert from "node:assert/strict";

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));
async function freePort() {
  const server = createServer();
  await new Promise<void>((resolve, reject) => { server.once("error", reject); server.listen(0, "127.0.0.1", resolve); });
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("Could not allocate a port");
  await new Promise<void>((resolve, reject) => server.close(e => e ? reject(e) : resolve()));
  return address.port;
}
async function run() {
  const port = await freePort();
  const base = "http://127.0.0.1:" + port;
  let server: ChildProcess | undefined;
  const created: string[] = [];
  async function start() {
    server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port), "-H", "127.0.0.1"], { stdio: "ignore" });
    for (let i = 0; i < 80; i++) {
      if (server.exitCode !== null) throw new Error("Next.js exited before startup");
      try { const r = await fetch(base + "/health"); if (r.ok) return; } catch { /* Wait for startup. */ }
      await sleep(500);
    }
    throw new Error("Server or database did not become ready");
  }
  async function stop() {
    if (!server || server.exitCode !== null) return;
    const exited = new Promise<void>(resolve => server!.once("exit", () => resolve()));
    server.kill();
    await exited;
    server = undefined;
  }
  async function request(path: string, method = "GET", body?: unknown) {
    const response = await fetch(base + path, { method, headers: body ? { "Content-Type": "application/json" } : undefined, body: body ? JSON.stringify(body) : undefined });
    return { status: response.status, data: await response.json() };
  }
  const workload = {
    scenarioName: "API verification " + randomUUID(), users: 80, storageGb: 10, dataTransferGb: 5,
    osControlRequired: false, campusDataRequired: true, trafficCurve: Array(24).fill(50),
  };
  try {
    await start();
    const health = await request("/health");
    assert.equal(health.status, 200); assert.equal(health.data.database, "connected"); assert.equal(health.data.problem, 2);
    assert.equal((await request("/api/health")).status, 200);
    assert.equal((await request("/api/estimate", "POST", {})).status, 400);
    const estimate = await request("/api/estimate", "POST", workload);
    assert.equal(estimate.status, 201);
    assert.match(estimate.data.scenario.id, /^[0-9a-f-]{36}$/);
    created.push(estimate.data.scenario.id);
    assert.equal(estimate.data.costBreakdown.length, 5);
    const scenario = await request("/api/scenarios", "POST", workload);
    assert.equal(scenario.status, 201);
    assert.match(scenario.data.scenario.id, /^[0-9a-f-]{36}$/);
    created.push(scenario.data.scenario.id);
    const list = await request("/api/scenarios");
    assert.equal(list.status, 200);
    assert.ok(list.data.scenarios.some((s: { id: string }) => s.id === created[0]));
    assert.equal((await request("/api/scenarios/" + created[0])).status, 200);
    assert.equal((await request("/api/scenarios/not-a-uuid")).status, 400);
    assert.equal((await request("/api/scenarios/" + randomUUID())).status, 404);
    await stop(); await start();
    assert.equal((await request("/api/scenarios/" + created[0])).status, 200);
    const sharedPage = await fetch(base + "/scenario/" + created[0]);
    assert.equal(sharedPage.status, 200);
    assert.ok((await sharedPage.text()).includes("CloudWise"));
    for (const id of created) {
      assert.equal((await request("/api/scenarios/" + id, "DELETE")).status, 200);
      assert.equal((await request("/api/scenarios/" + id)).status, 404);
    }
    created.length = 0;
    console.log("Live API checks passed: health, validation, create, list, detail, restart persistence, share URL and deletion.");
  } finally {
    if (server && server.exitCode === null) {
      for (const id of created) await request("/api/scenarios/" + id, "DELETE").catch(() => {});
    }
    await stop();
  }
}
run().catch(error => { console.error("Live API test failed:", error instanceof Error ? error.message : "unknown error"); process.exitCode = 1; });
