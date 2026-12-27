"use client";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { CloudIllustration } from "@/components/CloudIllustration";
import { ScenarioTable, useScenarios } from "@/components/ScenarioList";
export default function Dashboard() {
  const data = useScenarios();
  const models = new Set(data.items.map(s => s.recommendation.service)).size;
  const peak = data.items.length ? Math.max(...data.items.flatMap(s => s.trafficCurve)) : 0;
  return <>
    <div className="page-heading"><div className="eyebrow">CLOUD ADVISORY WORKSPACE</div><h1>Dashboard</h1><p>Plan workloads, compare costs, and explore cloud options.</p></div>
    <section className="hero"><div className="hero-copy"><div className="hero-tag"><Icon name="activity" width={15} height={15}/> Workload planning</div><h2>Make informed cloud decisions.</h2><p>Estimate monthly costs and simulate scaling with the ABES Cloud rate card.</p><Link href="/estimate" className="button primary"><Icon name="plus"/> New estimate</Link></div><CloudIllustration/></section>
    <div className="metrics">
      {[{label:"Saved scenarios", value:data.loading || data.error ? "—" : data.items.length, icon:"layers" as const, sub:"Stored in PostgreSQL"},
        {label:"Service models used", value:data.loading || data.error ? "—" : models, icon:"grid" as const, sub:"Across saved scenarios"},
        {label:"Peak traffic", value:data.loading || data.error ? "—" : peak + " req/s", icon:"activity" as const, sub:"Highest saved workload"}].map(m =>
        <div className="metric" key={m.label}><span className="metric-icon"><Icon name={m.icon}/></span><div><div className="muted">{m.label}</div><strong>{m.value}</strong><small>{m.sub}</small></div></div>)}
    </div>
    <section className="panel"><div className="section-heading"><div><h2>Saved scenarios</h2><p>Open a workload to review its estimate and scaling results.</p></div><Link className="text-button" href="/scenarios">View all <Icon name="arrow"/></Link></div><ScenarioTable {...data} items={data.items.slice(0, 5)}/></section>
  </>;
}
