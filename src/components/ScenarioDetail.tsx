"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Scenario } from "@/lib/workload";
import { Icon } from "./Icon";
import { money } from "./ScenarioList";
import { ResultCharts } from "./Charts";
export function ScenarioDetail({ id }: { id: string }) {
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const [shareUrl, setShareUrl] = useState("");
  useEffect(() => {
    let cancelled = false;
    fetch("/api/scenarios/" + encodeURIComponent(id), { cache: "no-store" }).then(async r => {
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || "Unable to load scenario.");
      if (!cancelled) setScenario(data.scenario);
    }).catch(e => { if (!cancelled) setError(e.message); });
    return () => { cancelled = true; };
  }, [id]);
  async function share() {
    const url = window.location.origin + "/scenario/" + id;
    setShareUrl(url);
    try { await navigator.clipboard.writeText(url); setCopied(true); } catch { setCopied(false); }
  }
  if (error) return <div className="notice error" role="alert">{error} <Link href="/scenarios">Back to scenarios</Link></div>;
  if (!scenario) return <div className="empty">Loading scenario…</div>;
  const { recommendation: r, elasticity: e, costs } = scenario;
  const cheapest = [...costs].sort((a,b) => a.total-b.total)[0];
  const expensive = [...costs].sort((a,b) => b.total-a.total)[0];
  const serviceNotes: Record<string, string> = {
    IaaS: "IaaS gives OS control and flexibility. Your team maintains the operating system and VMs.",
    PaaS: "PaaS simplifies application hosting. Infrastructure customization is more limited.",
    SaaS: "SaaS reduces maintenance through a subscription. Application customization depends on the provider.",
  };
  const deploymentNotes: Record<string, string> = {
    Public: "Public cloud offers flexible shared capacity. Review provider security and data policies.",
    Private: "Private cloud keeps infrastructure dedicated. Your organization manages its capacity.",
    Hybrid: "Hybrid cloud keeps sensitive data local and adds public capacity. Integration requires coordination.",
    Community: "Community cloud shares infrastructure and governance. Participating organizations must agree on policies.",
  };
  return <>
    <div className="page-heading heading-row"><div><div className="eyebrow">SCENARIO RESULTS</div><h1>{scenario.scenarioName}</h1><p>Saved {new Date(scenario.createdAt).toLocaleDateString("en-IN")} · Simulated ABES Cloud pricing</p></div>
      <button className="button secondary" onClick={() => void share()}><Icon name="link"/> {copied ? "Link copied" : "Share scenario"}</button></div>
    {shareUrl && <div className="notice"><a href={shareUrl}>{shareUrl}</a></div>}
    <section className="panel recommendation"><div className="eyebrow">RECOMMENDATION</div><h2>{r.service} · {r.deployment} Cloud</h2><p>{r.reason}</p>
      <p>{serviceNotes[r.service]} {deploymentNotes[r.deployment]}</p>
      <div className="detail-tags"><span>{scenario.users} users</span><span>{scenario.storageGb} GB storage</span><span>{scenario.dataTransferGb} GB transfer</span></div>
      <p className="muted">Other service options: {["IaaS", "PaaS", "SaaS"].filter(s => s !== r.service).join(", ")}. See <Link href="/how-we-decide">How we decide</Link> for selection rules and trade-offs.</p>
    </section>
    <div className="metrics">
      {[["Lowest monthly estimate",money(cheapest.total),cheapest.name],["Scaling savings",money(e.saved),"Compared with fixed capacity"],["SLA breach hours",String(e.breachHours.length),e.breachHours.map(h => String(h).padStart(2,"0")+":00").join(", ") || "No breaches"]].map(([label,value,sub]) => <div className="metric" key={label}><span className="metric-icon"><Icon name="activity"/></span><div><div className="muted">{label}</div><strong>{value}</strong><small>{sub}</small></div></div>)}
    </div>
    <section className="panel"><div className="section-heading"><div><h2>Monthly cost breakdown</h2><p>Simulated INR estimates. {cheapest.name} is the lowest, saving {money(expensive.total-cheapest.total)} against the highest option.</p></div></div>
      <div className="table-wrap"><table><thead><tr><th>Option</th><th>Compute / subscription</th><th>Storage</th><th>Transfer</th><th>Total</th></tr></thead><tbody>{costs.map(c => <tr key={c.name}><td>{c.name}</td><td>{money(c.compute)}</td><td>{money(c.storage)}</td><td>{money(c.transfer)}</td><td><strong>{money(c.total)}</strong></td></tr>)}</tbody></table></div>
    </section>
    <section className="panel"><h2>Elasticity summary</h2><p className="muted">VM {e.vmTier} · Peak {e.peak} req/s · {e.peakInstances} fixed instances</p><div className="detail-tags"><span>{e.dynamicInstanceHours} dynamic instance-hours</span><span>{e.fixedInstanceHours} fixed instance-hours</span><span>{e.wastePercent.toFixed(1)}% unused capacity</span></div><p className="muted">Unused capacity is the sum of unused requests/s divided by total provisioned capacity. Scale-up takes one hour, so sudden demand can cause breaches.</p></section>
    <ResultCharts result={scenario}/>
  </>;
}
