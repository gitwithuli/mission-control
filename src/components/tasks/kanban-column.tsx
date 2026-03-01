"use client";

import { Plus } from "lucide-react";
import type { Task } from "@/lib/tasks";
import { TaskCard } from "./task-card";

const columnConfig: Record<
  string,
  { label: string; color: string; dotColor: string }
> = {
  backlog: {
    label: "Backlog",
    color: "text-text-dim",
    dotColor: "bg-text-dim",
  },
  in_progress: {
    label: "In Progress",
    color: "text-amber",
    dotColor: "bg-amber",
  },
  done: { label: "Done", color: "text-green", dotColor: "bg-green" },
};

export function KanbanColumn({
  status,
  tasks,
  onAddTask,
  onDeleteTask,
  onDragStart,
  onDrop,
}: {
  status: string;
  tasks: Task[];
  onAddTask: (status: string) => void;
  onDeleteTask: (id: number) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
  onDrop: (e: React.DragEvent, status: string) => void;
}) {
  const config = columnConfig[status] ?? columnConfig.backlog;

  return (
    <div
      className="flex-1 min-w-[280px] flex flex-col"
      onDragOver={(e) => {
        e.preventDefault();
        e.currentTarget.classList.add("ring-1", "ring-accent/30");
      }}
      onDragLeave={(e) => {
        e.currentTarget.classList.remove("ring-1", "ring-accent/30");
      }}
      onDrop={(e) => {
        e.currentTarget.classList.remove("ring-1", "ring-accent/30");
        onDrop(e, status);
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span
            className={`w-2 h-2 rounded-full ${config.dotColor}`}
          />
          <span className={`text-xs font-semibold uppercase tracking-wider ${config.color}`}>
            {config.label}
          </span>
          <span className="text-xs text-text-dim font-mono">
            {tasks.length}
          </span>
        </div>
        <button
          onClick={() => onAddTask(status)}
          className="p-1 rounded-lg hover:bg-surface-2 text-text-dim hover:text-text transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 bg-surface-2/50 rounded-xl p-2 space-y-2 min-h-[200px] transition-all">
        {tasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onDelete={onDeleteTask}
            onDragStart={onDragStart}
          />
        ))}
        {tasks.length === 0 && (
          <div className="text-xs text-text-dim text-center py-8 opacity-50">
            No tasks
          </div>
        )}
      </div>
    </div>
  );
}
