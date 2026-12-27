"use client";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import type { Scenario } from "@/lib/workload";
import { Icon } from "./Icon";
export const money = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
export function useScenarios() {
  const [items, setItems] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const refresh = useCallback(async () => {
    setLoading(true); setError("");
    try {
      const response = await fetch("/api/scenarios", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to load scenarios.");
      setItems(data.scenarios);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to load scenarios."); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void Promise.resolve().then(refresh); }, [refresh]);
  return { items, loading, error, refresh };
}
export function ScenarioTable({ items, loading, error, refresh }: ReturnType<typeof useScenarios>) {
  const [actionError, setActionError] = useState("");
  async function remove(id: string) {
    if (!window.confirm("Delete this saved scenario permanently?")) return;
    setActionError("");
    try {
      const response = await fetch("/api/scenarios/" + id, { method: "DELETE" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Delete failed.");
      await refresh();
    } catch (e) { setActionError(e instanceof Error ? e.message : "Delete failed."); }
  }
  if (loading) return <div className="empty">Loading saved scenarios…</div>;
  if (error) return <div className="notice error">{error} <button className="text-button" onClick={() => void refresh()}>Retry</button></div>;
  return <>
    {actionError && <div className="notice error">{actionError}</div>}
    {!items.length ? <div className="empty"><span className="empty-icon"><Icon name="layers"/></span><strong>No saved scenarios yet</strong><p>Create an estimate to see it here.</p><Link href="/estimate" className="button secondary">Create estimate <Icon name="arrow"/></Link></div>
      : <div className="table-wrap"><table><thead><tr><th>Scenario</th><th>Service model</th><th>Deployment</th><th>Created</th><th><span className="sr-only">Actions</span></th></tr></thead><tbody>
        {items.map(s => <tr key={s.id}><td><Link className="table-link" href={"/scenario/" + s.id}>{s.scenarioName}</Link></td><td><span className="pill">{s.recommendation.service}</span></td><td>{s.recommendation.deployment}</td><td>{new Date(s.createdAt).toLocaleDateString("en-IN")}</td><td><button className="icon-button" aria-label={"Delete " + s.scenarioName} onClick={() => void remove(s.id)}><Icon name="trash"/></button></td></tr>)}
      </tbody></table></div>}
  </>;
}
