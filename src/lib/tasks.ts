import { getDb } from "./db";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: "backlog" | "in_progress" | "done";
  priority: "low" | "medium" | "high" | "urgent";
  assigned_agent: string | null;
  position: number;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  status?: Task["status"];
  priority?: Task["priority"];
  assigned_agent?: string | null;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: Task["status"];
  priority?: Task["priority"];
  assigned_agent?: string | null;
  position?: number;
}

export function getAllTasks(): Task[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM tasks ORDER BY position ASC, created_at DESC")
    .all() as Task[];
}

export function getTaskById(id: number): Task | undefined {
  const db = getDb();
  return db.prepare("SELECT * FROM tasks WHERE id = ?").get(id) as
    | Task
    | undefined;
}

export function createTask(input: CreateTaskInput): Task {
  const db = getDb();

  // Get max position for the status column
  const maxPos = db
    .prepare(
      "SELECT COALESCE(MAX(position), -1) as max_pos FROM tasks WHERE status = ?"
    )
    .get(input.status ?? "backlog") as { max_pos: number };

  const stmt = db.prepare(
    "INSERT INTO tasks (title, description, status, priority, assigned_agent, position) VALUES (?, ?, ?, ?, ?, ?)"
  );
  const result = stmt.run(
    input.title,
    input.description ?? "",
    input.status ?? "backlog",
    input.priority ?? "medium",
    input.assigned_agent ?? null,
    maxPos.max_pos + 1
  );

  return getTaskById(Number(result.lastInsertRowid))!;
}

export function updateTask(id: number, input: UpdateTaskInput): Task | null {
  const db = getDb();
  const existing = getTaskById(id);
  if (!existing) return null;

  const fields: string[] = [];
  const values: unknown[] = [];

  if (input.title !== undefined) {
    fields.push("title = ?");
    values.push(input.title);
  }
  if (input.description !== undefined) {
    fields.push("description = ?");
    values.push(input.description);
  }
  if (input.status !== undefined) {
    fields.push("status = ?");
    values.push(input.status);
  }
  if (input.priority !== undefined) {
    fields.push("priority = ?");
    values.push(input.priority);
  }
  if (input.assigned_agent !== undefined) {
    fields.push("assigned_agent = ?");
    values.push(input.assigned_agent);
  }
  if (input.position !== undefined) {
    fields.push("position = ?");
    values.push(input.position);
  }

  if (fields.length === 0) return existing;

  fields.push("updated_at = datetime('now')");
  values.push(id);

  db.prepare(`UPDATE tasks SET ${fields.join(", ")} WHERE id = ?`).run(
    ...values
  );
  return getTaskById(id)!;
}

export function deleteTask(id: number): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
  return result.changes > 0;
}
