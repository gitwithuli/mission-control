"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { ScrollText, RefreshCw, Search, RotateCcw } from "lucide-react";
import { LogLine } from "./log-line";

export function LogViewer() {
  const [lines, setLines] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [lineCount, setLineCount] = useState(200);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/openclaw/logs?lines=${lineCount}`);
      if (res.ok) {
        const data = await res.json();
        // Handle both array and string responses
        const logLines = Array.isArray(data)
          ? data
          : typeof data.logs === "string"
            ? data.logs.split("\n")
            : Array.isArray(data.logs)
              ? data.logs
              : [];
        setLines(logLines);
        setError("");
      } else {
        const data = await res.json();
        setError(data.error || "Failed to fetch logs");
        setLines([]);
      }
    } catch {
      setError("Gateway unreachable");
      setLines([]);
    } finally {
      setLoading(false);
    }
  }, [lineCount]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  useEffect(() => {
    if (!autoRefresh) return;
    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, [autoRefresh, fetchLogs]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [lines]);

  const filteredLines = search
    ? lines.filter((line) =>
        line.toLowerCase().includes(search.toLowerCase())
      )
    : lines;

  async function handleRestart() {
    if (!confirm("Restart the OpenClaw gateway?")) return;
    try {
      await fetch("/api/openclaw/restart", { method: "POST" });
      setTimeout(fetchLogs, 2000);
    } catch {
      setError("Failed to restart");
    }
  }

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <ScrollText className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold">Gateway Logs</h2>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-text-dim" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter logs..."
              className="bg-surface-2 border border-border rounded-lg pl-8 pr-3 py-1.5 text-xs w-48 focus:outline-none focus:border-accent"
            />
          </div>

          <select
            value={lineCount}
            onChange={(e) => setLineCount(Number(e.target.value))}
            className="bg-surface-2 border border-border rounded-lg px-2 py-1.5 text-xs focus:outline-none focus:border-accent"
          >
            <option value={100}>100 lines</option>
            <option value={200}>200 lines</option>
            <option value={500}>500 lines</option>
            <option value={1000}>1000 lines</option>
          </select>

          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`px-3 py-1.5 rounded-lg text-xs border transition-colors ${
              autoRefresh
                ? "bg-accent/20 border-accent text-accent"
                : "bg-surface-2 border-border text-text-dim hover:text-text"
            }`}
          >
            Auto
          </button>

          <button
            onClick={fetchLogs}
            disabled={loading}
            className="p-1.5 rounded-lg bg-surface-2 border border-border hover:border-accent transition-colors"
          >
            <RefreshCw
              className={`w-3.5 h-3.5 text-text-dim ${loading ? "animate-spin" : ""}`}
            />
          </button>

          <button
            onClick={handleRestart}
            className="p-1.5 rounded-lg bg-surface-2 border border-border hover:border-red hover:text-red transition-colors"
            title="Restart gateway"
          >
            <RotateCcw className="w-3.5 h-3.5 text-text-dim" />
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red/10 border border-red/30 rounded-lg px-3 py-2 text-sm text-red">
          {error}
        </div>
      )}

      <div
        ref={containerRef}
        className="flex-1 bg-[#0d0d14] border border-border rounded-xl p-4 overflow-auto min-h-[400px] max-h-[calc(100vh-280px)]"
      >
        {filteredLines.length > 0 ? (
          filteredLines.map((line, i) => <LogLine key={i} line={line} />)
        ) : (
          <div className="text-text-dim text-xs text-center py-8">
            {error
              ? "No logs available — gateway may be offline"
              : "No log lines match your filter"}
          </div>
        )}
      </div>
    </div>
  );
}
