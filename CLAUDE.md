# Mission Control — Agent Guidelines

## Project Overview
Personal dashboard ("cockpit") for monitoring and managing the OpenClaw AI agent setup. Runs on an office Mac mini M4 alongside the OpenClaw gateway.

## Stack
- Next.js 15+ (App Router) + Tailwind v4 + TypeScript
- better-sqlite3 for task board persistence
- SSE for live tmux streaming
- Polling (5s) for agent/gateway status
- lucide-react for icons
- Dark-only theme

## Conventions
- All server-side logic lives in Next.js API routes (no separate bridge server)
- Use `@/` path alias for imports from `src/`
- Prefer `async/await` over `.then()` chains
- Use typed env access via `@/lib/config`
- Keep components small and focused — one component per file
- No client-side state management library — use React state + context if needed
- No ORMs — raw SQL via better-sqlite3
- All API routes require auth (bearer token or cookie) via middleware

## File Organization
- `src/app/` — Pages and API routes (App Router)
- `src/components/` — React components grouped by feature
- `src/lib/` — Shared utilities, database, API clients

## Styling
- Tailwind v4 with CSS custom properties for theme colors
- Dark-only theme — no light mode support
- Inter for UI text, JetBrains Mono for code/terminal
- Use CSS variables from `globals.css` for consistent theming

## Development
```bash
npm install
npm run dev        # Dev server on :3000
npm run build      # Production build
npm start          # Production on :3100
```

## Deployment
```bash
scripts/setup.sh   # One-command install + build
pm2 start ecosystem.config.js  # Process management
```
