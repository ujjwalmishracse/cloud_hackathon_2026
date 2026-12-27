"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { templates } from "@/config/cloudConfig";
import { workloadSchema } from "@/lib/workload";
import { TrafficChart } from "@/components/Charts";
import { Icon } from "@/components/Icon";
export default function Estimate() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [users, setUsers] = useState("");
  const [storage, setStorage] = useState("0");
  const [transfer, setTransfer] = useState("0");
  const [os, setOs] = useState(false);
  const [campus, setCampus] = useState(false);
  const [shared, setShared] = useState(false);
  const [preference, setPreference] = useState<"managed" | "subscription">("managed");
  const [template, setTemplate] = useState("College ERP");
  const [traffic, setTraffic] = useState(templates["College ERP"].map(String));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError("");
    if ([users,storage,transfer,...traffic].some(v => v.trim() === "")) { setError("Complete all numeric fields."); return; }
    const parsed = workloadSchema.safeParse({ scenarioName:name, users:Number(users), storageGb:Number(storage), dataTransferGb:Number(transfer), osControlRequired:os, campusDataRequired:campus, trafficCurve:traffic.map(Number), hostingPreference:preference, sharedOrganizations:shared });
    if (!parsed.success) { setError(parsed.error.issues.map(i => i.path.join(".") + ": " + i.message).join(" · ")); return; }
    setSaving(true);
    try {
      const response = await fetch("/api/estimate", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(parsed.data) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Unable to save estimate.");
      router.push("/results/" + data.scenario.id);
    } catch (e) { setError(e instanceof Error ? e.message : "Unable to save estimate."); }
    finally { setSaving(false); }
  }
  return <>
    <div className="page-heading"><div className="eyebrow">WORKLOAD PLANNING</div><h1>New estimate</h1><p>Describe your workload to calculate costs and scaling behavior.</p></div>
    <form onSubmit={submit}>
      <section className="panel"><div className="section-heading"><div><h2>Workload details</h2><p>Set the baseline for your estimate.</p></div><span className="metric-icon"><Icon name="sliders"/></span></div>
        <div className="form-grid">
          <label>Scenario name<input required maxLength={120} value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Campus portal"/></label>
          <label>Number of users<input required type="number" min="1" step="1" value={users} onChange={e => setUsers(e.target.value)} placeholder="e.g. 800"/></label>
          <label>Storage (GB)<input required type="number" min="0" step="any" value={storage} onChange={e => setStorage(e.target.value)}/></label>
          <label>Monthly transfer (GB)<input required type="number" min="0" step="any" value={transfer} onChange={e => setTransfer(e.target.value)}/></label>
          <label>Hosting preference<select value={preference} onChange={e => setPreference(e.target.value as typeof preference)}><option value="managed">Managed application hosting</option><option value="subscription">Managed subscription application</option></select></label>
        </div>
        <div className="checks"><label><input type="checkbox" checked={os} onChange={e => setOs(e.target.checked)}/> OS-level control required</label><label><input type="checkbox" checked={campus} onChange={e => setCampus(e.target.checked)}/> Data must remain on campus</label><label><input type="checkbox" checked={shared} onChange={e => setShared(e.target.checked)}/> Organizations share requirements</label></div>
      </section>
      <section className="panel"><div className="section-heading"><div><h2>Hourly traffic</h2><p>Edit any hour after selecting a template. Values are requests per second.</p></div></div>
        <label className="template-select">Workload template<select value={template} onChange={e => { setTemplate(e.target.value); setTraffic(templates[e.target.value].map(String)); }}>{Object.keys(templates).map(t => <option key={t}>{t}</option>)}</select></label>
        <TrafficChart values={traffic.map(v => Math.max(0, Number(v) || 0))}/>
        <div className="hours-grid">{traffic.map((v,i) => <label key={i}>{String(i).padStart(2,"0")}:00<input required aria-label={"Traffic at " + String(i).padStart(2,"0") + ":00"} type="number" min="0" step="any" value={v} onChange={e => setTraffic(a => a.map((x,j) => j === i ? e.target.value : x))}/></label>)}</div>
      </section>
      {error && <div className="notice error" role="alert">{error}</div>}
      <div className="form-actions"><button className="button primary" disabled={saving}>{saving ? "Saving…" : "Calculate and save"} <Icon name="arrow"/></button></div>
    </form>
  </>;
}
