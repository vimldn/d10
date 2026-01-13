"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type DomainListItem = {
  domainName: string;
  dropTimeUtc: string;
  status: string;
  backordersCount: number;
};

type WorkerInfo = {
  ok: boolean;
  lastSeen: string | null;
  details: string | null;
};

export default function Dashboard() {
  const [domains, setDomains] = useState<DomainListItem[]>([]);
  const [worker, setWorker] = useState<WorkerInfo | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const d = await fetch("/api/domains", { cache: "no-store" }).then(r => r.json());
        const w = await fetch("/api/worker", { cache: "no-store" }).then(r => r.json());
        setDomains(d.items ?? []);
        setWorker(w);
      } catch (e: any) {
        setErr(String(e?.message ?? e));
      }
    })();
  }, []);

  return (
    <main>
      <h1 style={{ margin: "12px 0 6px" }}>Dashboard</h1>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", margin: "12px 0 18px" }}>
        <form action="/api/admin/ingest" method="post">
          <button style={btn()}>Ingest droplist now</button>
        </form>
        <form action="/api/admin/schedule" method="post">
          <button style={btnSecondary()}>Schedule next 24h</button>
        </form>
        <Link href="/dashboard/new" style={btnSecondaryLink()}>Add backorder</Link>
      </div>

      <div style={{ ...card(), marginBottom: 14 }}>
        <b>Worker</b>
        <div style={{ color: "#555", marginTop: 6 }}>
          Status: {worker?.ok ? "OK" : "Unknown"}<br/>
          Last seen: {worker?.lastSeen ? new Date(worker.lastSeen).toLocaleString() : "—"}
        </div>
      </div>

      <div style={card()}>
        <b>Tracked domains</b>
        {err && <div style={{ color: "crimson", marginTop: 10 }}>{err}</div>}
        <div style={{ marginTop: 10, overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={th()}>Domain</th>
                <th style={th()}>Drop time (UTC)</th>
                <th style={th()}>Status</th>
                <th style={th()}>Backorders</th>
              </tr>
            </thead>
            <tbody>
              {domains.map((d: DomainListItem) => (
                <tr key={d.domainName}>
                  <td style={td()}><Link href={`/domains/${encodeURIComponent(d.domainName)}`}>{d.domainName}</Link></td>
                  <td style={td()}>{new Date(d.dropTimeUtc).toISOString()}</td>
                  <td style={td()}>{d.status}</td>
                  <td style={td()}>{d.backordersCount}</td>
                </tr>
              ))}
              {domains.length === 0 && (
                <tr><td style={td()} colSpan={4}>No domains yet. Add a backorder first.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}

function card(): React.CSSProperties {
  return { background: "white", border: "1px solid #eee", borderRadius: 14, padding: 16, boxShadow: "0 10px 30px rgba(0,0,0,0.04)" };
}
function btn(): React.CSSProperties {
  return { padding: "10px 12px", borderRadius: 10, background: "#111", color: "white", border: "none", cursor: "pointer" };
}
function btnSecondary(): React.CSSProperties {
  return { padding: "10px 12px", borderRadius: 10, background: "white", border: "1px solid #ddd", cursor: "pointer" };
}
function btnSecondaryLink(): React.CSSProperties {
  return { padding: "10px 12px", borderRadius: 10, background: "white", border: "1px solid #ddd", textDecoration: "none", color: "#111" };
}
function th(): React.CSSProperties {
  return { textAlign: "left", fontSize: 12, color: "#555", padding: "8px 6px", borderBottom: "1px solid #eee" };
}
function td(): React.CSSProperties {
  return { padding: "10px 6px", borderBottom: "1px solid #f2f2f2", verticalAlign: "top" };
}
