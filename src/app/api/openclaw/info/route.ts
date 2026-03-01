import { NextResponse } from "next/server";
import { config } from "@/lib/config";
import { execSync } from "child_process";

function getOpenClawVersion(): string {
  try {
    // Try to find openclaw package.json via the configured bin path or common locations
    const locations = [
      process.env.OPENCLAW_PKG_PATH,
      "/usr/local/lib/node_modules/openclaw/package.json",
      `${process.env.HOME}/.nvm/versions/node/current/lib/node_modules/openclaw/package.json`,
    ].filter(Boolean);

    for (const loc of locations) {
      try {
        const pkg = execSync(
          `node -e "console.log(require('${loc}').version)"`,
          { encoding: "utf8", timeout: 3000 }
        ).trim();
        if (pkg) return pkg;
      } catch {}
    }

    // Fallback: ask openclaw directly
    const ver = execSync("openclaw --version 2>/dev/null || echo unknown", {
      encoding: "utf8",
      timeout: 3000,
    }).trim();
    return ver;
  } catch {
    return "unknown";
  }
}

export async function GET() {
  try {
    const url = config.openclawUrl();
    const res = await fetch(url, { signal: AbortSignal.timeout(3000) });
    if (res.ok) {
      return NextResponse.json({
        version: getOpenClawVersion(),
        model: process.env.OPENCLAW_MODEL || "anthropic/claude-sonnet-4-6",
        workspace: config.workspacePath(),
      });
    }
    return NextResponse.json({ error: "Failed to fetch info" }, { status: res.status });
  } catch {
    return NextResponse.json({ error: "Gateway unreachable" }, { status: 503 });
  }
}
