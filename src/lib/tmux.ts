import { execSync } from "child_process";

export interface TmuxSession {
  name: string;
  windows: number;
  created: string;
  attached: boolean;
}

export interface TmuxPane {
  session: string;
  window: string;
  paneId: string;
  title: string;
  width: number;
  height: number;
}

function exec(cmd: string): string {
  try {
    return execSync(cmd, { encoding: "utf-8", timeout: 5000 }).trim();
  } catch {
    return "";
  }
}

export function isTmuxAvailable(): boolean {
  return exec("which tmux") !== "";
}

export function listSessions(): TmuxSession[] {
  const output = exec(
    'tmux list-sessions -F "#{session_name}|#{session_windows}|#{session_created}|#{session_attached}" 2>/dev/null'
  );
  if (!output) return [];

  return output.split("\n").filter(Boolean).map((line) => {
    const [name, windows, created, attached] = line.split("|");
    return {
      name,
      windows: parseInt(windows, 10),
      created: new Date(parseInt(created, 10) * 1000).toISOString(),
      attached: attached === "1",
    };
  });
}

export function listPanes(session?: string): TmuxPane[] {
  const target = session ? `-t "${session}"` : "";
  const output = exec(
    `tmux list-panes ${target} -a -F "#{session_name}|#{window_name}|#{pane_id}|#{pane_title}|#{pane_width}|#{pane_height}" 2>/dev/null`
  );
  if (!output) return [];

  return output.split("\n").filter(Boolean).map((line) => {
    const [sessionName, window, paneId, title, width, height] = line.split("|");
    return {
      session: sessionName,
      window,
      paneId,
      title,
      width: parseInt(width, 10),
      height: parseInt(height, 10),
    };
  });
}

export function capturePane(
  target: string,
  lines: number = 200
): string {
  return exec(
    `tmux capture-pane -t "${target}" -p -S -${lines} 2>/dev/null`
  );
}
