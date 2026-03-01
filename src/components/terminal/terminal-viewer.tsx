"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Terminal, RefreshCw } from "lucide-react";
import { SessionPicker } from "./session-picker";
import { TerminalOutput } from "./terminal-output";

interface Session {
  name: string;
  windows: number;
  created: string;
  attached: boolean;
}

interface Pane {
  session: string;
  window: string;
  paneId: string;
  title: string;
  width: number;
  height: number;
}

export function TerminalViewer() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [panes, setPanes] = useState<Pane[]>([]);
  const [selectedTarget, setSelectedTarget] = useState<string | null>(null);
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const eventSourceRef = useRef<EventSource | null>(null);

  const fetchSessions = useCallback(async () => {
    try {
      const res = await fetch("/api/tmux/sessions");
      if (res.ok) {
        const data = await res.json();
        setSessions(data.sessions);
        setPanes(data.panes);
        setError("");
      } else {
        const data = await res.json();
        setError(data.error || "Failed to list sessions");
      }
    } catch {
      setError("Failed to connect");
    }
  }, []);

  useEffect(() => {
    fetchSessions();
  }, [fetchSessions]);

  useEffect(() => {
    if (!selectedTarget) return;

    // Close previous SSE connection
    eventSourceRef.current?.close();

    const es = new EventSource(
      `/api/tmux/stream?target=${encodeURIComponent(selectedTarget)}`
    );
    eventSourceRef.current = es;

    es.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.output !== undefined) {
          setContent(data.output);
        }
        if (data.error) {
          setError(data.error);
        }
      } catch {
        // ignore parse errors
      }
    };

    es.onerror = () => {
      setError("SSE connection lost. Reconnecting...");
    };

    return () => {
      es.close();
    };
  }, [selectedTarget]);

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Terminal className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold">Terminal Viewer</h2>
        </div>
        <div className="flex items-center gap-3">
          <SessionPicker
            sessions={sessions}
            panes={panes}
            selectedTarget={selectedTarget}
            onSelect={setSelectedTarget}
          />
          <button
            onClick={fetchSessions}
            className="p-2 rounded-lg bg-surface-2 border border-border hover:border-accent transition-colors"
            title="Refresh sessions"
          >
            <RefreshCw className="w-4 h-4 text-text-dim" />
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red/10 border border-red/30 rounded-lg px-3 py-2 text-sm text-red">
          {error}
        </div>
      )}

      <TerminalOutput content={content} />
    </div>
  );
}
