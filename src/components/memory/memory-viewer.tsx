"use client";

import { useEffect, useState, useCallback } from "react";
import { Brain, FileText, RefreshCw } from "lucide-react";
import { MarkdownRenderer } from "./markdown-renderer";

export function MemoryViewer() {
  const [memoryContent, setMemoryContent] = useState("");
  const [dailyNotes, setDailyNotes] = useState<string[]>([]);
  const [selectedNote, setSelectedNote] = useState<string | null>(null);
  const [noteContent, setNoteContent] = useState("");
  const [activeTab, setActiveTab] = useState<"memory" | "daily">("memory");
  const [error, setError] = useState("");

  const fetchMemory = useCallback(async () => {
    try {
      const res = await fetch("/api/memory");
      if (res.ok) {
        const data = await res.json();
        setMemoryContent(data.content);
        setError("");
      } else {
        setError("MEMORY.md not found in workspace");
        setMemoryContent("");
      }
    } catch {
      setError("Failed to load memory file");
    }
  }, []);

  const fetchDailyNotes = useCallback(async () => {
    try {
      const res = await fetch("/api/memory/daily");
      if (res.ok) {
        const data = await res.json();
        setDailyNotes(data.notes || []);
      }
    } catch {
      // Silently handle — daily notes are optional
    }
  }, []);

  const fetchNoteContent = useCallback(async (file: string) => {
    try {
      const res = await fetch(`/api/memory/daily?file=${encodeURIComponent(file)}`);
      if (res.ok) {
        const data = await res.json();
        setNoteContent(data.content);
        setSelectedNote(file);
      }
    } catch {
      setNoteContent("Failed to load note");
    }
  }, []);

  useEffect(() => {
    fetchMemory();
    fetchDailyNotes();
  }, [fetchMemory, fetchDailyNotes]);

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Brain className="w-5 h-5 text-accent" />
          <h2 className="text-lg font-semibold">Agent Memory</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("memory")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === "memory"
                ? "bg-accent text-white"
                : "bg-surface-2 text-text-dim hover:text-text"
            }`}
          >
            MEMORY.md
          </button>
          <button
            onClick={() => setActiveTab("daily")}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              activeTab === "daily"
                ? "bg-accent text-white"
                : "bg-surface-2 text-text-dim hover:text-text"
            }`}
          >
            Daily Notes
          </button>
          <button
            onClick={() => {
              fetchMemory();
              fetchDailyNotes();
            }}
            className="p-1.5 rounded-lg bg-surface-2 border border-border hover:border-accent transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5 text-text-dim" />
          </button>
        </div>
      </div>

      {error && activeTab === "memory" && (
        <div className="bg-amber/10 border border-amber/30 rounded-lg px-3 py-2 text-sm text-amber">
          {error}
        </div>
      )}

      {activeTab === "memory" ? (
        <div className="bg-surface border border-border rounded-xl p-6 overflow-auto flex-1 min-h-[400px] max-h-[calc(100vh-280px)]">
          {memoryContent ? (
            <MarkdownRenderer content={memoryContent} />
          ) : (
            <div className="text-text-dim text-sm text-center py-8">
              No MEMORY.md found in workspace directory.
              <br />
              <span className="text-xs">
                Configure WORKSPACE_PATH in .env.local
              </span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex gap-4 flex-1 min-h-[400px] max-h-[calc(100vh-280px)]">
          {/* Notes list */}
          <div className="w-48 shrink-0 bg-surface border border-border rounded-xl overflow-y-auto">
            {dailyNotes.length > 0 ? (
              <div className="p-2 space-y-0.5">
                {dailyNotes.map((note) => (
                  <button
                    key={note}
                    onClick={() => fetchNoteContent(note)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center gap-2 ${
                      selectedNote === note
                        ? "bg-accent/20 text-accent"
                        : "text-text-dim hover:text-text hover:bg-surface-2"
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">
                      {note.replace(".md", "")}
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-4 text-xs text-text-dim text-center">
                No daily notes found
              </div>
            )}
          </div>

          {/* Note content */}
          <div className="flex-1 bg-surface border border-border rounded-xl p-6 overflow-auto">
            {noteContent ? (
              <MarkdownRenderer content={noteContent} />
            ) : (
              <div className="text-text-dim text-sm text-center py-8">
                Select a daily note to view
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
