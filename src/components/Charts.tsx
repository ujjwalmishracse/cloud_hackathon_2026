"use client";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Calculation } from "@/lib/workload";
const blue = "#356ae6";
const hour = (h: number) => String(h).padStart(2, "0") + ":00";
export function TrafficChart({ values }: { values: number[] }) {
  const data = values.map((traffic, hour) => ({ hour, traffic }));
  return <div className="chart"><ResponsiveContainer width="100%" height="100%"><AreaChart data={data} margin={{ top: 12, right: 16, left: 0, bottom: 0 }}>
    <defs><linearGradient id="trafficFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor={blue} stopOpacity={0.26}/><stop offset="100%" stopColor={blue} stopOpacity={0.02}/></linearGradient></defs>
    <CartesianGrid stroke="#e7ebf2" strokeDasharray="3 3" vertical={false}/><XAxis dataKey="hour" tickFormatter={hour} interval={5} tick={{fontSize:11}}/><YAxis width={44} tick={{fontSize:11}}/><Tooltip labelFormatter={v => hour(Number(v))}/><Area type="monotone" dataKey="traffic" name="Requests/s" stroke={blue} fill="url(#trafficFill)" strokeWidth={2}/>
  </AreaChart></ResponsiveContainer></div>;
}
export function ResultCharts({ result }: { result: Calculation }) {
  const data = result.elasticity.hours;
  return <div className="chart-grid">
    <section className="panel"><h2>Traffic and capacity</h2><p className="muted">Requests per second across the day.</p>
      <div className="chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={data}><CartesianGrid stroke="#e7ebf2" vertical={false}/><XAxis dataKey="hour" tickFormatter={hour} interval={5}/><YAxis width={45}/><Tooltip labelFormatter={v => hour(Number(v))}/><Legend/><Line dataKey="traffic" name="Traffic" stroke={blue} dot={false}/><Line dataKey="capacity" name="Capacity" stroke="#15966b" dot={false}/></LineChart></ResponsiveContainer></div>
    </section>
    <section className="panel"><h2>Instance scaling</h2><p className="muted">Dynamic instances compared with fixed peak capacity.</p>
      <div className="chart"><ResponsiveContainer width="100%" height="100%"><LineChart data={data}><CartesianGrid stroke="#e7ebf2" vertical={false}/><XAxis dataKey="hour" tickFormatter={hour} interval={5}/><YAxis width={35}/><Tooltip labelFormatter={v => hour(Number(v))}/><Legend/><Line type="stepAfter" dataKey="active" name="Active" stroke={blue} dot={false}/><Line dataKey="fixed" name="Fixed" stroke="#d99a31" dot={false}/></LineChart></ResponsiveContainer></div>
    </section>
    <section className="panel"><h2>Unused capacity</h2><p className="muted">Provisioned requests/s above demand.</p>
      <div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={data}><CartesianGrid stroke="#e7ebf2" vertical={false}/><XAxis dataKey="hour" tickFormatter={hour} interval={5}/><YAxis width={45}/><Tooltip labelFormatter={v => hour(Number(v))}/><Bar dataKey="unused" name="Unused req/s" fill="#83a6f5" radius={[3,3,0,0]}/></BarChart></ResponsiveContainer></div>
    </section>
    <section className="panel"><h2>Monthly cost comparison</h2><p className="muted">Simulated totals in INR.</p>
      <div className="chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={result.costs} layout="vertical" margin={{left:8,right:16}}><CartesianGrid stroke="#e7ebf2" horizontal={false}/><XAxis type="number" tick={{fontSize:10}}/><YAxis dataKey="name" type="category" width={105} tick={{fontSize:11}}/><Tooltip/><Bar dataKey="total" name="Monthly cost" fill={blue} radius={[0,4,4,0]}/></BarChart></ResponsiveContainer></div>
    </section>
  </div>;
}
