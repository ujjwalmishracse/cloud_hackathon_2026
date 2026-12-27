"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
const links = [
  { href: "/", label: "Dashboard", icon: "grid" },
  { href: "/estimate", label: "New estimate", icon: "plus" },
  { href: "/scenarios", label: "Saved scenarios", icon: "layers" },
  { href: "/compare", label: "Compare", icon: "compare" },
  { href: "/how-we-decide", label: "How we decide", icon: "book" },
] as const;
export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [db, setDb] = useState<"checking" | "connected" | "unavailable">("checking");
  useEffect(() => {
    fetch("/health", { cache: "no-store" }).then(r => r.json()).then(d => setDb(d.database === "connected" ? "connected" : "unavailable")).catch(() => setDb("unavailable"));
  }, []);
  const current = links.find(l => l.href === path)?.label ?? "Scenario details";
  return <div className="shell">
    <aside className="sidebar">
      <Link href="/" className="brand"><span className="brand-mark"><Icon name="cloud" width={26} height={26}/></span><span>CloudWise<small>Cloud advisory</small></span></Link>
      <div className="nav-caption">WORKSPACE</div>
      <nav>{links.map(l => <Link key={l.href} href={l.href} className={path === l.href ? "nav-link active" : "nav-link"}><Icon name={l.icon}/><span>{l.label}</span></Link>)}</nav>
      <div className="sidebar-bottom"><span className="mini-mark"><Icon name="cloud"/></span><div>ABES Cloud<small>Simulation workspace</small></div></div>
    </aside>
    <div className="main min-w-0">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> <strong>{current}</strong></div><div className="status"><i className={db === "connected" ? "online" : ""}/>{db === "checking" ? "Checking database" : db === "connected" ? "Database connected" : "Database unavailable"}</div></header>
      <main className="content">{children}</main>
    </div>
  </div>;
}
