"use client";

import { useEffect, useState } from "react";

interface GatewayHealth {
  status: string;
  version?: string;
}

interface GatewayInfo {
  version?: string;
  model?: string;
  workspace?: string;
}

const agents = [
  {
    id: "local",
    name: "Main Agent",
    role: "Chief of Staff · Mission Control",
    emoji: "🤖",
    color: "linear-gradient(135deg, #ff6b35, #9b59b6)",
    status: "busy" as const,
    badge: "MAIN AGENT",
    badgeClass: "badge-orange",
    task: "Ready for orders",
    typing: true,
    scrollText: "openclaw · gateway active · watching logs · ready",
  },
  {
    id: "node",
    name: "Node Agent",
    role: "Infrastructure · Secondary Node",
    emoji: "⚡",
    color: "linear-gradient(135deg, #00b4d8, #0077b6)",
    status: "idle" as const,
    badge: "NODE",
    badgeClass: "badge-blue",
    task: "Standing by",
    typing: false,
    scrollText: "openclaw · secondary node · listening on :18789",
  },
  {
    id: "founder",
    name: "Founder",
    role: "Builder · HQ",
    emoji: "👑",
    color: "linear-gradient(135deg, #ffd700, #ff8c00)",
    status: "online" as const,
    badge: "FOUNDER",
    badgeClass: "badge-gold",
    task: "Shipping daily 🚀",
    typing: false,
    scrollText: "building · shipping daily · mission control deployed",
  },
];

const feed = [
  { icon: "🚀", text: "Mission Control deployed — pm2 + Next.js", time: "Day 1 · Agent", badge: "DONE", badgeClass: "badge-green" },
  { icon: "🌐", text: "OpenClaw gateway connected", time: "Day 1 · Agent", badge: "LIVE", badgeClass: "badge-green" },
  { icon: "🔐", text: "Cloudflare tunnel configured", time: "Day 1 · Agent", badge: "LIVE", badgeClass: "badge-green" },
];

const queue: { icon: string; text: string; time: string; badge: string; badgeClass: string }[] = [
  // Add your tasks here
];

export function HQDashboard() {
  const [health, setHealth] = useState<GatewayHealth | null>(null);
  const [nodeHealth, setNodeHealth] = useState<{status:string}|null>(null);
  const [info, setInfo] = useState<GatewayInfo | null>(null);
  const [clock, setClock] = useState("");

  useEffect(() => {
    function updateClock() {
      const now = new Date();
      setClock(now.toTimeString().split(" ")[0]);
    }
    updateClock();
    const t = setInterval(updateClock, 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    async function fetchStatus() {
      try {
        const [hr, ir] = await Promise.all([
          fetch("/api/openclaw/health"),
          fetch("/api/openclaw/info"),
        ]);
        if (hr.ok) setHealth(await hr.json());
        const nr = await fetch("/api/thor/health");
        if (nr.ok) setNodeHealth(await nr.json()); else setNodeHealth({status:"unreachable"});
        if (ir.ok) setInfo(await ir.json());
      } catch {}
    }
    fetchStatus();
    const t = setInterval(fetchStatus, 10000);
    return () => clearInterval(t);
  }, []);

  const gatewayOnline = health?.status === "ok";

  return (
    <>
      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }
        @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0;} }
        @keyframes scroll { 0%{transform:translateX(100%);} 100%{transform:translateX(-100%);} }
        .hq-pulse { animation: pulse 2s infinite; }
        .hq-pulse-fast { animation: pulse 1s infinite; }
        .typing-cursor::after { content:'▋'; animation: blink 1s infinite; }
        .scroll-text { animation: scroll 10s linear infinite; white-space: nowrap; display: inline-block; will-change: transform; }
        .desk-hover { transition: all 0.3s; }
        .desk-hover:hover { transform: translateY(-2px); }
        .badge-green { background: rgba(0,255,136,0.1); color: #00ff88; border: 1px solid rgba(0,255,136,0.25); }
        .badge-orange { background: rgba(255,107,53,0.1); color: #ff6b35; border: 1px solid rgba(255,107,53,0.25); }
        .badge-purple { background: rgba(155,89,182,0.1); color: #9b59b6; border: 1px solid rgba(155,89,182,0.25); }
        .badge-blue { background: rgba(0,180,216,0.1); color: #00b4d8; border: 1px solid rgba(0,180,216,0.25); }
        .badge-gold { background: rgba(255,215,0,0.1); color: #ffd700; border: 1px solid rgba(255,215,0,0.25); }
        .badge-dim { background: rgba(30,30,30,1); color: #555; border: 1px solid #333; }
        @media (max-width: 768px) {
          .hq-header { flex-direction: column !important; align-items: flex-start !important; gap: 12px !important; }
          .hq-stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .hq-agents-grid { grid-template-columns: 1fr 1fr !important; }
          .hq-bottom-cols { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .hq-agents-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      {/* Header */}
      <div className="hq-header" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:32 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ fontSize:28 }}>🤖</span>
          <div>
            <div style={{ fontSize:18, fontWeight:700, color:"#fff" }}>Mission Control — HQ</div>
            <div style={{ fontSize:12, color:"#555", marginTop:2 }}>
              Powered by OpenClaw ·{" "}
              <span className="hq-pulse" style={{ display:"inline-block", width:8, height:8, background: gatewayOnline ? "#00ff88" : "#ff4444", borderRadius:"50%", marginRight:4, verticalAlign:"middle" }}></span>
              {gatewayOnline ? "All systems operational" : "Gateway offline"}
            </div>
          </div>
        </div>
        <div style={{ fontSize:13, color:"#ff6b35", fontWeight:600, fontFamily:"monospace" }}>{clock}</div>
      </div>

      {/* Stats */}
      <div className="hq-stats-grid" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(150px,1fr))", gap:16, marginBottom:24 }}>
        {[
          { label: "OpenClaw", value: (() => { const v = info?.version || health?.version || ""; return v ? v.replace(/^\d{4}\./, "") : "—"; })(), sub: "Gateway version", color: "#9b59b6" },
          { label: "Model", value: "Sonnet 4.6", sub: info?.model || "anthropic/claude-sonnet-4-6", color: "#fff", small: true },
          { label: "Gateway", value: gatewayOnline ? "ONLINE" : "OFFLINE", sub: "localhost:18789", color: gatewayOnline ? "#00ff88" : "#ff4444" },
          { label: "Workspace", value: "READY", sub: info?.workspace || "~/.openclaw/workspace", color: "#00ff88" },
          { label: "Agents", value: "1", sub: "Main Agent", color: "#00ff88" },
          { label: "Node", value: nodeHealth?.status === "ok" ? "ONLINE" : nodeHealth?.status === "unreachable" ? "OFFLINE" : nodeHealth?.status === "unconfigured" ? "N/A" : "...", sub: process.env.NODE_NAME || "Secondary node", color: nodeHealth?.status === "ok" ? "#00ff88" : nodeHealth?.status === "unconfigured" ? "#555" : "#ff4444" },
        ].map(s => (
          <div key={s.label} style={{ background:"#0f0f1a", border:"1px solid #1a1a2e", borderRadius:12, padding:20 }}>
            <div style={{ fontSize:10, color:"#555", textTransform:"uppercase", letterSpacing:1, marginBottom:8 }}>{s.label}</div>
            <div style={{ fontSize: s.small ? 14 : 24, fontWeight:700, color: s.color, paddingTop: s.small ? 6 : 0 }}>{s.value}</div>
            <div style={{ fontSize:11, color:"#555", marginTop:4 }}>{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Office */}
      <div style={{ background:"#0f0f1a", border:"1px solid #1a1a2e", borderRadius:16, padding:28, marginBottom:24, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:0, left:0, right:0, height:2, background:"linear-gradient(90deg, #ff6b35, #9b59b6, #00b4d8, #00ff88)" }}></div>
        <div style={{ fontSize:11, textTransform:"uppercase", letterSpacing:2, color:"#555", marginBottom:24 }}>🏠 The Team</div>
        <div className="hq-agents-grid" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(180px,1fr))", gap:20 }}>
          {agents.map(a => (
            <div key={a.id} className="desk-hover" style={{
              background: a.id === "founder" ? "#1a1500" : "#141422",
              border: `1px solid ${a.id === "founder" ? "rgba(255,215,0,0.27)" : a.status === "busy" ? "rgba(0,255,136,0.27)" : a.status === "online" ? "rgba(255,215,0,0.2)" : "#2a2a2a"}`,
              borderRadius:12, padding:20, display:"flex", flexDirection:"column", alignItems:"center", gap:10,
              opacity: a.status === "idle" && a.id !== "founder" ? 0.7 : 1,
            }}>
              {/* Monitor */}
              <div style={{ width:"100%", height:44, background:"#0d0d1f", border:"1px solid #2a2a3a", borderRadius:6, overflow:"hidden", position:"relative" }}>
                <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", padding:"4px 8px", fontSize:8, color:"rgba(0,255,136,0.53)", overflow:"hidden" }}>
                  <span className="scroll-text">{a.scrollText}</span>
                </div>
              </div>
              {/* Avatar */}
              <div style={{ width:56, height:56, borderRadius:12, background: a.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, position:"relative" }}>
                {a.emoji}
                <div className={a.status === "busy" ? "hq-pulse-fast" : ""} style={{
                  position:"absolute", bottom:-3, right:-3, width:14, height:14, borderRadius:"50%",
                  border:"2px solid #141422",
                  background: a.id === "node" ? (nodeHealth?.status === "ok" ? "#00ff88" : "#ff4444") : a.status === "busy" ? "#ff6b35" : a.status === "online" ? "#00ff88" : "#555",
                }}></div>
              </div>
              <div style={{ fontSize:13, fontWeight:600, color:"#fff", textAlign:"center" }}>{a.name}</div>
              <div style={{ fontSize:10, color:"#555", textTransform:"uppercase", letterSpacing:1, textAlign:"center" }}>{a.role}</div>
              <div className={a.typing ? "typing-cursor" : ""} style={{
                fontSize:10, color:"#888", textAlign:"center", lineHeight:1.5, padding:"6px 8px",
                background:"#0a0a14", borderRadius:6, width:"100%", minHeight:36,
                display:"flex", alignItems:"center", justifyContent:"center",
              }}>{a.task}</div>
              <span className={a.badgeClass} style={{ fontSize:9, fontWeight:600, textTransform:"uppercase", letterSpacing:1, padding:"2px 8px", borderRadius:4 }}>{a.badge}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom two columns */}
      <div className="hq-bottom-cols" style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:24 }}>
        {/* Feed */}
        <div style={{ background:"#0f0f1a", border:"1px solid #1a1a2e", borderRadius:16, padding:24 }}>
          <div style={{ fontSize:11, textTransform:"uppercase", letterSpacing:2, color:"#555", marginBottom:16 }}>📡 Recent Activity</div>
          {feed.map((f, i) => (
            <div key={i} style={{ display:"flex", gap:12, padding:"10px 0", borderBottom: i < feed.length-1 ? "1px solid #111122" : "none", alignItems:"flex-start" }}>
              <span style={{ fontSize:16, flexShrink:0, marginTop:2 }}>{f.icon}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, color:"#ccc", lineHeight:1.4 }}>{f.text}</div>
                <div style={{ fontSize:10, color:"#444", marginTop:3 }}>{f.time}</div>
              </div>
              <span className={f.badgeClass} style={{ fontSize:9, fontWeight:600, textTransform:"uppercase", letterSpacing:1, padding:"2px 8px", borderRadius:4, flexShrink:0 }}>{f.badge}</span>
            </div>
          ))}
          {feed.length === 0 && <div style={{ fontSize:12, color:"#444" }}>No recent activity.</div>}
        </div>

        {/* Queue */}
        <div style={{ background:"#0f0f1a", border:"1px solid #1a1a2e", borderRadius:16, padding:24 }}>
          <div style={{ fontSize:11, textTransform:"uppercase", letterSpacing:2, color:"#555", marginBottom:16 }}>📋 Active Queue</div>
          {queue.map((q, i) => (
            <div key={i} style={{ display:"flex", gap:12, padding:"10px 0", borderBottom: i < queue.length-1 ? "1px solid #111122" : "none", alignItems:"flex-start" }}>
              <span style={{ fontSize:16, flexShrink:0, marginTop:2 }}>{q.icon}</span>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, color:"#ccc", lineHeight:1.4 }}>{q.text}</div>
                <div style={{ fontSize:10, color:"#444", marginTop:3 }}>{q.time}</div>
              </div>
              <span className={q.badgeClass} style={{ fontSize:9, fontWeight:600, textTransform:"uppercase", letterSpacing:1, padding:"2px 8px", borderRadius:4, flexShrink:0 }}>{q.badge}</span>
            </div>
          ))}
          {queue.length === 0 && <div style={{ fontSize:12, color:"#444" }}>Queue is empty. Add tasks to get started.</div>}
        </div>
      </div>
    </>
  );
}

export function CommandCenter() {
  const nodeName = "node"; // Change to match NODE_NAME env var
  const [target, setTarget] = useState<"local"|string>("local");
  const [command, setCommand] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function run(action?: string) {
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/command", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ target, command: command || undefined, action }),
      });
      const data = await res.json();
      setOutput(data.output || data.error || "Done");
    } catch {
      setOutput("Request failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ background:"#0f0f1a", border:"1px solid #1a1a2e", borderRadius:16, padding:24, marginTop:24 }}>
      <div style={{ fontSize:11, textTransform:"uppercase", letterSpacing:2, color:"#555", marginBottom:16 }}>⌨️ Command Center</div>
      
      {/* Target selector */}
      <div style={{ display:"flex", gap:8, marginBottom:12 }}>
        {(["local", nodeName] as const).map(t => (
          <button key={t} onClick={() => setTarget(t)} style={{
            padding:"6px 16px", borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer", border:"1px solid",
            background: target === t ? (t === "local" ? "rgba(255,107,53,0.15)" : "rgba(0,180,216,0.15)") : "transparent",
            color: target === t ? (t === "local" ? "#ff6b35" : "#00b4d8") : "#555",
            borderColor: target === t ? (t === "local" ? "#ff6b35" : "#00b4d8") : "#333",
          }}>{t === "local" ? "🤖 Local" : `⚡ ${nodeName.charAt(0).toUpperCase() + nodeName.slice(1)}`}</button>
        ))}
      </div>

      {/* Command input */}
      <div style={{ display:"flex", gap:8, marginBottom:12 }}>
        <input
          value={command}
          onChange={e => setCommand(e.target.value)}
          onKeyDown={e => e.key === "Enter" && !loading && run()}
          placeholder={target === "local" ? "Message the agent..." : "Shell command on remote node..."}
          style={{
            flex:1, background:"#0a0a14", border:"1px solid #1e1e35", borderRadius:8,
            padding:"8px 12px", color:"#e0e0e0", fontSize:13, fontFamily:"monospace", outline:"none",
          }}
        />
        <button onClick={() => run()} disabled={loading || !command} style={{
          padding:"8px 20px", borderRadius:8, background:"#ff6b35", color:"#fff",
          border:"none", fontSize:12, fontWeight:600, cursor: loading || !command ? "not-allowed" : "pointer",
          opacity: loading || !command ? 0.5 : 1,
        }}>{loading ? "..." : "Send"}</button>
      </div>

      {/* Action buttons */}
      <div style={{ display:"flex", gap:8, marginBottom:12 }}>
        <button onClick={() => run("upgrade")} disabled={loading} style={{
          padding:"6px 14px", borderRadius:8, fontSize:11, fontWeight:600, cursor:"pointer",
          background:"rgba(155,89,182,0.15)", color:"#9b59b6", border:"1px solid rgba(155,89,182,0.3)",
          opacity: loading ? 0.5 : 1,
        }}>⬆️ Upgrade OpenClaw</button>
        <button onClick={() => run("backup")} disabled={loading} style={{
          padding:"6px 14px", borderRadius:8, fontSize:11, fontWeight:600, cursor:"pointer",
          background:"rgba(0,255,136,0.1)", color:"#00ff88", border:"1px solid rgba(0,255,136,0.25)",
          opacity: loading ? 0.5 : 1,
        }}>💾 Backup</button>
      </div>

      {/* Output */}
      {output && (
        <pre style={{
          background:"#060610", border:"1px solid #1a1a2e", borderRadius:8, padding:12,
          fontSize:11, color:"#00ff88", fontFamily:"monospace", whiteSpace:"pre-wrap",
          maxHeight:200, overflowY:"auto", margin:0,
        }}>{output}</pre>
      )}
    </div>
  );
}
