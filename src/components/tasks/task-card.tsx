"use client";

import { Trash2, GripVertical } from "lucide-react";
import type { Task } from "@/lib/tasks";
import { agents } from "@/lib/agents";

const priorityColors: Record<string, string> = {
  low: "text-text-dim",
  medium: "text-blue",
  high: "text-amber",
  urgent: "text-red",
};

const priorityLabels: Record<string, string> = {
  low: "Low",
  medium: "Med",
  high: "High",
  urgent: "Urgent",
};

export function TaskCard({
  task,
  onDelete,
  onDragStart,
}: {
  task: Task;
  onDelete: (id: number) => void;
  onDragStart: (e: React.DragEvent, task: Task) => void;
}) {
  const agent = task.assigned_agent
    ? agents.find((a) => a.id === task.assigned_agent)
    : null;

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      className="bg-surface border border-border rounded-xl p-3 cursor-grab active:cursor-grabbing hover:border-accent/50 transition-colors group"
    >
      <div className="flex items-start gap-2">
        <GripVertical className="w-4 h-4 text-text-dim/30 mt-0.5 shrink-0 group-hover:text-text-dim" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium leading-snug">{task.title}</p>
          {task.description && (
            <p className="text-xs text-text-dim mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
          <div className="flex items-center gap-2 mt-2">
            <span
              className={`text-[10px] font-mono font-medium ${priorityColors[task.priority]}`}
            >
              {priorityLabels[task.priority]}
            </span>
            {agent && (
              <span className="text-[10px] text-text-dim flex items-center gap-1">
                <span>{agent.emoji}</span>
                {agent.name}
              </span>
            )}
          </div>
        </div>
        <button
          onClick={() => onDelete(task.id)}
          className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red/10 hover:text-red text-text-dim transition-all"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
