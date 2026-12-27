"use client";
import Link from "next/link";
import { ScenarioTable, useScenarios } from "@/components/ScenarioList";
import { Icon } from "@/components/Icon";
export default function Scenarios() {
  const data = useScenarios();
  return <><div className="page-heading heading-row"><div><div className="eyebrow">WORKSPACE</div><h1>Saved scenarios</h1><p>Review and manage workloads stored in Neon.</p></div><Link className="button primary" href="/estimate"><Icon name="plus"/> New estimate</Link></div><section className="panel"><ScenarioTable {...data}/></section></>;
}
