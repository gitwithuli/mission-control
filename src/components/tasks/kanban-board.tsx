"use client";

import { useEffect, useState, useCallback } from "react";
import { KanbanSquare } from "lucide-react";
import type { Task } from "@/lib/tasks";
import { KanbanColumn } from "./kanban-column";
import { TaskForm } from "./task-form";

const COLUMNS = ["backlog", "in_progress", "done"] as const;

export function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState<string | null>(null);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async () => {
    try {
      const res = await fetch("/api/tasks");
      if (res.ok) {
        setTasks(await res.json());
        setError("");
      } else {
        setError("Failed to load tasks");
      }
    } catch {
      setError("Failed to connect");
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  async function handleCreateTask(data: {
    title: string;
    description: string;
    priority: string;
    assigned_agent: string;
    status: string;
  }) {
    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: data.title,
        description: data.description,
        priority: data.priority,
        assigned_agent: data.assigned_agent || null,
        status: data.status,
      }),
    });

    if (res.ok) {
      setShowForm(null);
      fetchTasks();
    }
  }

  async function handleDeleteTask(id: number) {
    await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    fetchTasks();
  }

  function handleDragStart(e: React.DragEvent, task: Task) {
    e.dataTransfer.setData("text/plain", String(task.id));
    e.dataTransfer.effectAllowed = "move";
  }

  async function handleDrop(e: React.DragEvent, status: string) {
    e.preventDefault();
    const taskId = e.dataTransfer.getData("text/plain");
    if (!taskId) return;

    await fetch(`/api/tasks/${taskId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchTasks();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <KanbanSquare className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold">Task Board</h2>
      </div>

      {error && (
        <div className="bg-red/10 border border-red/30 rounded-lg px-3 py-2 text-sm text-red">
          {error}
        </div>
      )}

      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLUMNS.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={tasks.filter((t) => t.status === status)}
            onAddTask={setShowForm}
            onDeleteTask={handleDeleteTask}
            onDragStart={handleDragStart}
            onDrop={handleDrop}
          />
        ))}
      </div>

      {showForm && (
        <TaskForm
          initialStatus={showForm}
          onSubmit={handleCreateTask}
          onClose={() => setShowForm(null)}
        />
      )}
    </div>
  );
}
