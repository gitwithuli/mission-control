# Mission Control 🛸

**Mission Control** is a self-hosted dashboard for [OpenClaw](https://openclaw.ai) — giving you a real-time command center for your AI agents, running on your own hardware.

> Built with Next.js 15, Tailwind CSS, and a dark terminal aesthetic.

---

## Screenshot

```
┌─────────────────────────────────────────────────────────────┐
│  🤖 Mission Control — HQ                    12:34:56        │
├──────────┬──────────┬──────────┬──────────┬─────────────────┤
│ OpenClaw │  Model   │ Gateway  │ Workspace │      Node       │
│  2.26    │Sonnet 4.6│  ONLINE  │  READY   │     ONLINE      │
├──────────┴──────────┴──────────┴──────────┴─────────────────┤
│  🏠 The Team                                                 │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐             │
│  │ 🤖 Agent   │  │ ⚡ Node    │  │ 👑 Founder │             │
│  │ MAIN AGENT │  │    NODE    │  │  FOUNDER   │             │
│  └────────────┘  └────────────┘  └────────────┘             │
└─────────────────────────────────────────────────────────────┘
```

*(Screenshot coming soon — contributions welcome!)*

---

## Features

- **🏠 HQ Dashboard** — Office-style agent desks with live status indicators and scrolling activity feeds
- **📡 Real-time Status** — OpenClaw gateway health, version detection, and model info — auto-refreshes every 10 seconds
- **⚡ Secondary Node Support** — Connect a remote node (Raspberry Pi, VPS, etc.) via env vars; SSH commands and upgrade/backup actions work out of the box
- **⌨️ Command Center** — Send messages to your local agent or run shell commands on remote nodes, with Upgrade and Backup shortcuts
- **🖥️ Terminal** — Attach to live tmux sessions on your agent's machine
- **📋 Tasks** — Kanban-style task board backed by local JSON files
- **📝 Memory** — Browse your agent's daily memory files and long-term `MEMORY.md` in a rendered markdown viewer
- **📜 Logs** — Tail OpenClaw gateway logs in real time
- **🔒 Auth** — Simple token-based login; protected via middleware

---

## Quick Start

### Prerequisites

- Node.js 18+
- [OpenClaw](https://openclaw.ai) installed and running (`openclaw gateway start`)
- PM2 (optional, for production)

### 1. Clone

```bash
git clone https://github.com/gitwithuli/mission-control.git
cd mission-control
```

### 2. Run setup

```bash
chmod +x setup.sh && ./setup.sh
```

Or manually:

```bash
cp .env.example .env.local
npm install
```

### 3. Configure

Edit `.env.local` with your values:

```env
OPENCLAW_URL=http://127.0.0.1:18789
OPENCLAW_TOKEN=your-gateway-token
MC_AUTH_TOKEN=your-dashboard-password
WORKSPACE_PATH=/home/youruser/.openclaw/workspace
```

### 4. Run

**Development:**
```bash
npm run dev
```

**Production (with PM2):**
```bash
npm run build
pm2 start ecosystem.config.js
```

Visit `http://localhost:3000` and log in with your `MC_AUTH_TOKEN`.

---

## Architecture

```
Browser
  │
  └─► Next.js App (port 3000)
        │
        ├─ /api/openclaw/*   ──► OpenClaw Gateway (localhost:18789)
        ├─ /api/thor/health  ──► Remote Node Gateway (NODE_URL)
        ├─ /api/command      ──► Local agent / SSH to remote node
        ├─ /api/tmux/*       ──► tmux sessions
        ├─ /api/memory/*     ──► Workspace files (WORKSPACE_PATH)
        └─ /api/tasks/*      ──► data/tasks.json
```

---

## Adding a Secondary Node

Mission Control supports one secondary node (e.g. a Raspberry Pi running OpenClaw).

Add to `.env.local`:

```env
NODE_URL=http://192.168.1.50:18789
NODE_TOKEN=your-node-gateway-token
NODE_NAME=Thor
NODE_VERSION=2026.2.24
NODE_SSH_HOST=admin@192.168.1.50
NODE_NPM_PATH=/home/admin/.nvm/versions/node/v24.0.0/bin/npm
```

Then restart the app. The node card on the dashboard will go green when it's reachable.

---

## Exposing via Cloudflare Tunnel

To access Mission Control remotely:

```bash
# Install cloudflared
brew install cloudflare/cloudflare/cloudflared

# Create a tunnel
cloudflared tunnel create mission-control

# Add to config (~/.cloudflared/config.yml)
# tunnel: <tunnel-id>
# ingress:
#   - hostname: hq.your-domain.com
#     service: http://localhost:3000
#   - service: http_status:404

# Run
cloudflared tunnel run mission-control
```

Your dashboard is now available at `https://hq.your-domain.com`.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Styling | Tailwind CSS + inline styles |
| Runtime | Node.js |
| Process manager | PM2 |
| AI Backend | OpenClaw Gateway |
| Auth | JWT-style cookie (middleware) |
| Storage | Local JSON files |

---

## Environment Variables Reference

See [`.env.example`](.env.example) for the full list with descriptions.

---

## Contributing

PRs welcome! Please:
- Keep personal details out of the code (use env vars)
- Follow the existing file structure
- Test with `npm run build` before submitting

---

## License

MIT © [gitwithuli](https://github.com/gitwithuli/mission-control)
