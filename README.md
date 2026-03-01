# Mission Control

A self-hosted dashboard for monitoring and managing [OpenClaw](https://github.com/anthropics/openclaw) AI agent setups. Built for Mac mini (or any machine) running OpenClaw gateway — gives you live visibility into agents, tmux sessions, tasks, memory, and logs from any device.

![Next.js](https://img.shields.io/badge/Next.js-15-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind-v4-38bdf8) ![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Dashboard** — Gateway health, agent status grid, quick stats at a glance
- **Terminal Viewer** — Live tmux session streaming via SSE (read-only)
- **Task Board** — Kanban board (Backlog / In Progress / Done) with drag-and-drop, backed by SQLite
- **Logs Viewer** — Gateway log viewer with search, filtering, and color-coded log levels
- **Memory Viewer** — Browse agent MEMORY.md and daily notes from the workspace
- **Auth** — Simple token-based authentication with httpOnly cookies
- **Mobile Ready** — Responsive layout with bottom tab navigation on small screens

## Architecture

Mission Control runs as a single Next.js process alongside your OpenClaw gateway. No separate bridge server needed — Next.js API routes handle everything.

```
Any device (browser)
    | HTTPS (Cloudflare Tunnel / Tailscale / etc.)
    v
Your server (Mac mini, Linux box, etc.):
    ├── Next.js (port 3100) ← Mission Control
    │   ├── API routes → OpenClaw gateway (localhost:18789)
    │   ├── API routes → tmux CLI (local exec)
    │   ├── API routes → SQLite task board (local file)
    │   └── API routes → filesystem (MEMORY.md, daily notes)
    └── OpenClaw Gateway (port 18789)
        └── Your agents
```

## Quick Start

### Prerequisites

- **Node.js 18+** (recommend 20+)
- **OpenClaw gateway** running on the same machine
- **tmux** (optional, for terminal viewer)

### Setup

```bash
git clone https://github.com/your-username/mission-control.git
cd mission-control
./scripts/setup.sh
```

This will install dependencies, create the `data/` directory, copy `.env.example` to `.env.local`, and build for production.

### Configure

Edit `.env.local` with your values:

```env
# OpenClaw gateway URL (running on the same machine)
OPENCLAW_URL=http://127.0.0.1:18789

# Bearer token for your OpenClaw gateway API
OPENCLAW_TOKEN=your-gateway-token

# Auth token for Mission Control UI (pick any secure string)
MC_AUTH_TOKEN=your-dashboard-password

# Path to your agent's workspace directory
WORKSPACE_PATH=~/.openclaw/agents/main/workspace
```

### Run

**Development:**
```bash
npm run dev
# → http://localhost:3000
```

**Production:**
```bash
npm run build
npm start
# → http://localhost:3100
```

**With pm2 (recommended for always-on):**
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup  # auto-start on boot
```

### Access Remotely

To access Mission Control from your phone or laptop outside your network, use one of:

- [Cloudflare Tunnel](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/) (free, HTTPS)
- [Tailscale](https://tailscale.com/) (free, VPN mesh)
- Any reverse proxy with HTTPS

## Customization

### Agents

Edit `src/lib/agents.ts` to match your OpenClaw agent setup. The default roster includes common agent roles (orchestrator, developer, designer, etc.) but you should customize it to reflect your actual agents.

Each agent has:
```typescript
{
  id: "unique-id",
  name: "Display Name",
  role: "Role Title",
  department: "department-key",  // groups agents in the dashboard
  emoji: "🤖",
  color: "#hex",
  skills: ["Skill 1", "Skill 2"],
  description: "What this agent does.",
  screenLines: ["// idle display text"],
}
```

Departments are also configurable in the same file.

### Theming

The dashboard uses a dark-only theme. Colors are defined as CSS custom properties in `src/app/globals.css` under `@theme` — edit them to change the palette.

## Tech Stack

- **Next.js 15** (App Router) — pages + API routes in one process
- **Tailwind CSS v4** — styling
- **better-sqlite3** — task board persistence (zero-config, single file)
- **SSE** — live tmux streaming (simpler than WebSocket, works through CF Tunnel)
- **lucide-react** — icons
- **TypeScript** — throughout

## Project Structure

```
mission-control/
├── scripts/setup.sh           # One-command setup
├── ecosystem.config.js        # pm2 config
├── data/                      # SQLite database (gitignored)
└── src/
    ├── middleware.ts           # Auth middleware
    ├── app/
    │   ├── globals.css         # Theme + Tailwind
    │   ├── layout.tsx          # Root layout
    │   ├── page.tsx            # Dashboard
    │   ├── login/              # Login page
    │   ├── terminal/           # Tmux viewer
    │   ├── tasks/              # Kanban board
    │   ├── memory/             # Memory/notes viewer
    │   ├── logs/               # Gateway logs
    │   └── api/                # All API routes
    ├── components/             # React components by feature
    └── lib/                    # Shared utilities
        ├── config.ts           # Typed env vars
        ├── auth.ts             # Cookie helpers
        ├── openclaw-client.ts  # Gateway API wrapper
        ├── agents.ts           # Agent roster (customize this!)
        ├── tmux.ts             # tmux CLI wrappers
        ├── db.ts               # SQLite connection
        ├── tasks.ts            # Task CRUD
        └── memory.ts           # Filesystem helpers
```

## API Routes

| Route | Method | Description |
|-------|--------|-------------|
| `/api/auth/login` | POST | Authenticate with token |
| `/api/auth/logout` | POST | Clear session |
| `/api/openclaw/health` | GET | Gateway health check |
| `/api/openclaw/info` | GET | Gateway info |
| `/api/openclaw/model` | GET | Current model info |
| `/api/openclaw/logs` | GET | Gateway logs |
| `/api/openclaw/restart` | POST | Restart gateway |
| `/api/tmux/sessions` | GET | List tmux sessions/panes |
| `/api/tmux/stream` | GET | SSE stream of pane output |
| `/api/tmux/capture` | GET | One-shot pane capture |
| `/api/tasks` | GET/POST | List/create tasks |
| `/api/tasks/[id]` | GET/PUT/DELETE | Read/update/delete task |
| `/api/memory` | GET | Read MEMORY.md |
| `/api/memory/daily` | GET | List/read daily notes |

All API routes (except auth) require authentication via `Authorization: Bearer <token>` header or session cookie.

## License

MIT
