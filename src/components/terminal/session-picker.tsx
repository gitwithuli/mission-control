"use client";

import { ChevronDown } from "lucide-react";

interface Session {
  name: string;
  windows: number;
  attached: boolean;
}

interface Pane {
  session: string;
  window: string;
  paneId: string;
}

export function SessionPicker({
  sessions,
  panes,
  selectedTarget,
  onSelect,
}: {
  sessions: Session[];
  panes: Pane[];
  selectedTarget: string | null;
  onSelect: (target: string) => void;
}) {
  if (sessions.length === 0) {
    return (
      <div className="text-sm text-text-dim">No tmux sessions found</div>
    );
  }

  return (
    <div className="relative">
      <select
        value={selectedTarget ?? ""}
        onChange={(e) => onSelect(e.target.value)}
        className="appearance-none bg-surface-2 border border-border rounded-lg px-3 py-2 pr-8 text-sm text-text focus:outline-none focus:border-accent cursor-pointer"
      >
        <option value="" disabled>
          Select a pane...
        </option>
        {sessions.map((session) => {
          const sessionPanes = panes.filter((p) => p.session === session.name);
          return sessionPanes.map((pane) => (
            <option key={pane.paneId} value={pane.paneId}>
              {session.name}:{pane.window} ({pane.paneId})
              {session.attached ? " [attached]" : ""}
            </option>
          ));
        })}
      </select>
      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-text-dim pointer-events-none" />
    </div>
  );
}
