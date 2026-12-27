"use client";
import { useState } from "react";
import { money, useScenarios } from "@/components/ScenarioList";
export default function Compare() {
  const { items, loading, error } = useScenarios();
  const [first, setFirst] = useState("");
  const [second, setSecond] = useState("");
  const a = items.find(s => s.id === first);
  const b = items.find(s => s.id === second);
  return <>
    <div className="page-heading"><div className="eyebrow">WORKSPACE</div><h1>Compare scenarios</h1><p>Compare two saved workloads side by side.</p></div>
    <section className="panel"><h2>Select scenarios</h2><p className="muted">Choose two records from your saved scenarios.</p>
      {loading ? <p>Loading…</p> : error ? <div className="notice error">{error}</div> : <div className="form-grid">
        {[{label:"First scenario", value:first, change:setFirst}, {label:"Second scenario", value:second, change:setSecond}].map(s => <label key={s.label}>{s.label}<select value={s.value} onChange={e => s.change(e.target.value)}><option value="">Select a scenario</option>{items.map(i => <option value={i.id} key={i.id}>{i.scenarioName}</option>)}</select></label>)}
      </div>}
    </section>
    {a && b && (a.id === b.id ? <div className="notice">Choose two different scenarios.</div> : <section className="panel"><h2>Comparison</h2><div className="table-wrap"><table><thead><tr><th>Metric</th><th>{a.scenarioName}</th><th>{b.scenarioName}</th></tr></thead><tbody>
      {[
        ["Users", a.users,b.users], ["Service model",a.recommendation.service,b.recommendation.service],
        ["Deployment",a.recommendation.deployment,b.recommendation.deployment], ["Peak req/s",a.elasticity.peak,b.elasticity.peak],
        ["SLA breach hours",a.elasticity.breachHours.length,b.elasticity.breachHours.length], ["Scaling savings",money(a.elasticity.saved),money(b.elasticity.saved)],
        ...a.costs.map((c,i) => [c.name,money(c.total),money(b.costs[i].total)]),
      ].map(([label,x,y]) => <tr key={label}><td>{label}</td><td>{x}</td><td>{y}</td></tr>)}
    </tbody></table></div></section>)}
  </>;
}
