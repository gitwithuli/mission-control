import { NextRequest, NextResponse } from "next/server";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

// Env vars for local node
const LOCAL_NPM_PATH = process.env.NPM_PATH || "npm";
const LOCAL_OPENCLAW_BIN = process.env.OPENCLAW_BIN || "openclaw";

// Env vars for secondary node (e.g. Raspberry Pi via SSH)
const NODE_SSH_HOST = process.env.NODE_SSH_HOST; // e.g. admin@your-node-ip
const NODE_NPM_PATH = process.env.NODE_NPM_PATH || "npm";
const NODE_NAME = (process.env.NODE_NAME || "node").toLowerCase();

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const { target, command, action } = body || {};

  if (!command && !action) {
    return NextResponse.json({ error: "No command or action" }, { status: 400 });
  }

  try {
    // === LOCAL (main agent) ===
    if (target === "local" || !target) {
      if (action === "upgrade") {
        const result = await execAsync(
          `${LOCAL_NPM_PATH} install -g openclaw@latest 2>&1 && ${LOCAL_OPENCLAW_BIN} gateway restart 2>&1 | head -5`,
          { timeout: 120000 }
        );
        return NextResponse.json({ ok: true, output: result.stdout + result.stderr });
      }

      if (action === "backup") {
        const ts = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
        const result = await execAsync(
          `cp ~/.openclaw/openclaw.json ~/.openclaw/openclaw.json.bak-${ts} && ` +
          `tar czf ~/.openclaw/backups/workspace-${ts}.tar.gz -C ~/.openclaw workspace 2>/dev/null || true && ` +
          `echo "Backup complete: ${ts}"`,
          { timeout: 30000 }
        );
        return NextResponse.json({ ok: true, output: result.stdout });
      }

      // Send message to the local agent's main session
      const escaped = command.replace(/'/g, "'\\''");
      const result = await execAsync(
        `${LOCAL_OPENCLAW_BIN} agent --message '${escaped}' --json 2>&1 | tail -20`,
        { timeout: 60000 }
      );
      return NextResponse.json({ ok: true, output: result.stdout });
    }

    // === SECONDARY NODE (e.g. Raspberry Pi via SSH) ===
    if (target === NODE_NAME) {
      if (!NODE_SSH_HOST) {
        return NextResponse.json({ error: "NODE_SSH_HOST not configured" }, { status: 503 });
      }

      if (action === "upgrade") {
        const result = await execAsync(
          `ssh -o StrictHostKeyChecking=no -o ConnectTimeout=10 ${NODE_SSH_HOST} ` +
          `"${NODE_NPM_PATH} install -g openclaw@latest 2>&1 | tail -5 && ` +
          `openclaw gateway restart 2>&1 | head -3"`,
          { timeout: 120000 }
        );
        return NextResponse.json({ ok: true, output: result.stdout + result.stderr });
      }

      if (action === "backup") {
        const ts = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
        const result = await execAsync(
          `ssh -o StrictHostKeyChecking=no -o ConnectTimeout=10 ${NODE_SSH_HOST} ` +
          `"cp ~/.openclaw/openclaw.json ~/.openclaw/openclaw.json.bak-${ts} && echo 'Backup done: ${ts}'"`,
          { timeout: 30000 }
        );
        return NextResponse.json({ ok: true, output: result.stdout });
      }

      // Run a shell command on the secondary node via SSH
      const escaped = command.replace(/'/g, "'\\''");
      const result = await execAsync(
        `ssh -o StrictHostKeyChecking=no -o ConnectTimeout=10 ${NODE_SSH_HOST} '${escaped}'`,
        { timeout: 30000 }
      );
      return NextResponse.json({ ok: true, output: result.stdout + result.stderr });
    }

    return NextResponse.json({ error: "Unknown target" }, { status: 400 });
  } catch (err: unknown) {
    const e = err as { stdout?: string; stderr?: string; message?: string };
    return NextResponse.json({ ok: false, output: (e.stdout || "") + (e.stderr || "") || e.message });
  }
}
