"use client";

import { useEffect, useState } from "react";
import { StatusIndicator } from "./status-indicator";

export function HeaderBar() {
  const [time, setTime] = useState("");
  const [gatewayStatus, setGatewayStatus] = useState<
    "online" | "degraded" | "offline"
  >("offline");

  useEffect(() => {
    function updateClock() {
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      );
    }
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch("/api/openclaw/health");
        if (res.ok) {
          const data = await res.json();
          setGatewayStatus(data.status === "ok" ? "online" : "degraded");
        } else {
          setGatewayStatus("offline");
        }
      } catch {
        setGatewayStatus("offline");
      }
    }
    checkHealth();
    const interval = setInterval(checkHealth, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-14 bg-surface border-b border-border flex items-center justify-between px-4 md:px-6 shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-accent to-purple-400 rounded-lg flex items-center justify-center text-sm font-extrabold text-white shadow-[0_0_16px_var(--color-accent-glow)]">
          C
        </div>
        <h1 className="text-base font-bold tracking-tight hidden sm:block">
          Mission Control
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs">
          <StatusIndicator status={gatewayStatus} size="md" />
          <span className="text-text-dim hidden sm:inline">
            Gateway{" "}
            <span
              className={
                gatewayStatus === "online"
                  ? "text-green"
                  : gatewayStatus === "degraded"
                    ? "text-amber"
                    : "text-red"
              }
            >
              {gatewayStatus === "online"
                ? "Online"
                : gatewayStatus === "degraded"
                  ? "Degraded"
                  : "Offline"}
            </span>
          </span>
        </div>
        <span className="text-sm font-mono text-text-dim">{time}</span>
      </div>
    </header>
  );
}
