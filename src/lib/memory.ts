import fs from "fs";
import path from "path";

function resolveWorkspacePath(): string {
  const raw = process.env.WORKSPACE_PATH ?? "~/.openclaw/agents/main/workspace";
  if (raw.startsWith("~")) {
    return path.join(process.env.HOME ?? "/root", raw.slice(1));
  }
  return raw;
}

export function readMemoryFile(): string | null {
  try {
    const workspacePath = resolveWorkspacePath();
    const memoryPath = path.join(workspacePath, "MEMORY.md");
    return fs.readFileSync(memoryPath, "utf-8");
  } catch {
    return null;
  }
}

export function listDailyNotes(): string[] {
  try {
    const workspacePath = resolveWorkspacePath();
    const dailyDir = path.join(workspacePath, "daily");

    if (!fs.existsSync(dailyDir)) return [];

    return fs
      .readdirSync(dailyDir)
      .filter((f) => f.endsWith(".md"))
      .map((f) => path.basename(f))
      .sort()
      .reverse();
  } catch {
    return [];
  }
}

export function readDailyNote(filename: string): string | null {
  try {
    // Path traversal protection
    const safe = path.basename(filename);
    if (safe !== filename || !filename.endsWith(".md")) {
      return null;
    }

    const workspacePath = resolveWorkspacePath();
    const notePath = path.join(workspacePath, "daily", safe);
    return fs.readFileSync(notePath, "utf-8");
  } catch {
    return null;
  }
}
