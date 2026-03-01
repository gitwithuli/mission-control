"use client";

import { useEffect, useState } from "react";
import { Wifi, WifiOff, Server } from "lucide-react";
import { StatusIndicator } from "../status-indicator";

interface GatewayInfo {
  status: string;
  model?: string;
  uptime?: string;
  version?: string;
}

export function GatewayStatusCard() {
  const [info, setInfo] = useState<GatewayInfo | null>(null);
  const [status, setStatus] = useState<"online" | "degraded" | "offline">(
    "offline"
  );

  useEffect(() => {
    async function fetchStatus() {
      try {
        const [healthRes, infoRes] = await Promise.all([
          fetch("/api/openclaw/health"),
          fetch("/api/openclaw/info"),
        ]);

        if (healthRes.ok) {
          const health = await healthRes.json();
          setStatus(health.status === "ok" ? "online" : "degraded");
        } else {
          setStatus("offline");
        }

        if (infoRes.ok) {
          const data = await infoRes.json();
          setInfo(data);
        }
      } catch {
        setStatus("offline");
      }
    }

    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-surface border border-border rounded-2xl p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surface-2 flex items-center justify-center">
            <Server className="w-5 h-5 text-accent" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">OpenClaw Gateway</h3>
            <div className="flex items-center gap-2 mt-0.5">
              <StatusIndicator status={status} />
              <span className="text-xs text-text-dim">
                {status === "online"
                  ? "Connected"
                  : status === "degraded"
                    ? "Degraded"
                    : "Unreachable"}
              </span>
            </div>
          </div>
        </div>
        {status === "online" ? (
          <Wifi className="w-5 h-5 text-green" />
        ) : (
          <WifiOff className="w-5 h-5 text-red" />
        )}
      </div>

      {status === "offline" ? (
        <p className="text-xs text-text-dim">
          Gateway is offline or unreachable. Check that OpenClaw is running on
          the configured port.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {info?.model && (
            <div>
              <p className="text-[10px] uppercase tracking-wider text-text-dim">
                Model
              </p>
              <p className="text-sm font-mono">{info.model}</p>
            </div>
          )}
          {info?.version && (
            <div>
              <p className="text-[10px] uppercase tracking-wider text-text-dim">
                Version
              </p>
              <p className="text-sm font-mono">{info.version}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
