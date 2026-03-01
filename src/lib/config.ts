function env(key: string, fallback?: string): string {
  const value = process.env[key] ?? fallback;
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}

export const config = {
  openclawUrl: () => env("OPENCLAW_URL", "http://127.0.0.1:18789"),
  openclawToken: () => env("OPENCLAW_TOKEN"),
  authToken: () => env("MC_AUTH_TOKEN"),
  workspacePath: () => env("WORKSPACE_PATH", "~/.openclaw/agents/main/workspace"),
} as const;
