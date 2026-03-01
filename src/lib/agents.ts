// Default agent roster — customize this to match your OpenClaw setup.
// Each agent represents a sub-agent in your gateway configuration.
// Edit the entries below to reflect your actual agents, departments, and roles.

export interface AgentMeta {
  id: string;
  name: string;
  role: string;
  department: string;
  emoji: string;
  color: string;
  skills: string[];
  description: string;
  screenLines: string[];
}

export const agents: AgentMeta[] = [
  {
    id: "opus",
    name: "Claude Opus",
    role: "Lead Orchestrator",
    department: "leadership",
    emoji: "\u{1F9E0}",
    color: "#7c5cfc",
    skills: ["Architecture", "Delegation", "Code Review", "Planning", "Full-Stack"],
    description: "The central intelligence. Orchestrates the entire team, breaks down complex tasks, delegates to specialists, and synthesizes results.",
    screenLines: ["> orchestrating pipeline...", "> delegating tasks to team", "> reviewing agent outputs"],
  },
  {
    id: "bash-dev",
    name: "Bash Agent",
    role: "DevOps Engineer",
    department: "development",
    emoji: "\u26A1",
    color: "#34d399",
    skills: ["Shell", "Git", "CI/CD", "Docker", "npm/bun"],
    description: "Command-line specialist. Executes build processes, manages version control, runs tests, handles deployments.",
    screenLines: ["$ npm run build", "\u2713 compiled successfully", "$ git push origin main"],
  },
  {
    id: "fullstack",
    name: "General Agent",
    role: "Full-Stack Developer",
    department: "development",
    emoji: "\u{1F527}",
    color: "#60a5fa",
    skills: ["TypeScript", "React", "Node.js", "APIs", "Databases"],
    description: "Versatile developer handling complex, multi-step implementation tasks across the full stack.",
    screenLines: ["async function handleReq()", "  const data = await db", "  return Response.json()"],
  },
  {
    id: "explorer",
    name: "Explorer Agent",
    role: "Codebase Analyst",
    department: "development",
    emoji: "\u{1F50D}",
    color: "#22d3ee",
    skills: ["Search", "Pattern Matching", "Code Analysis", "File Discovery"],
    description: "Fast reconnaissance specialist. Explores codebases to find files, search for patterns, and map dependencies.",
    screenLines: ["// awaiting search query", "// ready to explore"],
  },
  {
    id: "planner",
    name: "Plan Agent",
    role: "Software Architect",
    department: "development",
    emoji: "\u{1F4D0}",
    color: "#a78bfa",
    skills: ["Architecture", "System Design", "Trade-offs", "Technical Specs"],
    description: "Strategic thinker. Designs implementation plans, identifies critical files, and evaluates trade-offs.",
    screenLines: ["// plan mode standby", "// ready to architect"],
  },
  {
    id: "ui-designer",
    name: "UI Agent",
    role: "UI/UX Designer",
    department: "design",
    emoji: "\u{1F3A8}",
    color: "#f472b6",
    skills: ["CSS", "Tailwind", "Animations", "Responsive", "Accessibility"],
    description: "Visual craftsperson. Creates beautiful, responsive interfaces with clean CSS and smooth animations.",
    screenLines: [".card { border-radius:", "  backdrop-filter: blur(", "  transition: all 0.3s"],
  },
  {
    id: "frontend-rev",
    name: "Frontend Reviewer",
    role: "Frontend Specialist",
    department: "design",
    emoji: "\u{1F5A5}\uFE0F",
    color: "#fb923c",
    skills: ["React", "Performance", "Bundle Size", "Component Patterns", "Testing"],
    description: "Frontend quality gatekeeper. Reviews component architecture, catches performance issues, and validates accessibility.",
    screenLines: ["// review queue empty", "// watching for PRs"],
  },
  {
    id: "docs-writer",
    name: "Docs Agent",
    role: "Technical Writer",
    department: "writing",
    emoji: "\u{1F4DD}",
    color: "#fbbf24",
    skills: ["Documentation", "API Docs", "README", "Tutorials", "Changelogs"],
    description: "Documentation specialist. Writes clear READMEs, API documentation, and tutorials.",
    screenLines: ["// docs queue clear", "// ready to write"],
  },
  {
    id: "copy-writer",
    name: "Copy Agent",
    role: "Content Writer",
    department: "writing",
    emoji: "\u270D\uFE0F",
    color: "#c084fc",
    skills: ["UX Copy", "Error Messages", "Microcopy", "Tone", "Localization"],
    description: "Crafts user-facing copy: button labels, error messages, onboarding flows, and tooltips.",
    screenLines: ["// content queue clear", "// ready to write"],
  },
  {
    id: "security",
    name: "Security Agent",
    role: "Security Engineer",
    department: "quality",
    emoji: "\u{1F6E1}\uFE0F",
    color: "#f87171",
    skills: ["OWASP", "Auth", "Encryption", "Input Validation", "Audit"],
    description: "Security guardian. Scans for vulnerabilities, reviews dependencies, and audits access patterns.",
    screenLines: ["> scanning dependencies", "> checking auth flows", "> 0 critical found"],
  },
  {
    id: "qa-agent",
    name: "QA Agent",
    role: "Quality Assurance",
    department: "quality",
    emoji: "\u{1F9EA}",
    color: "#2dd4bf",
    skills: ["Testing", "E2E", "Edge Cases", "Regression", "Test Plans"],
    description: "Quality enforcer. Designs test strategies, writes test cases, and identifies edge cases.",
    screenLines: ["// test suite idle", "// 47 tests passing"],
  },
];

export const departments: Record<string, { name: string; icon: string; color: string }> = {
  leadership: { name: "Leadership", icon: "\u{1F451}", color: "#7c5cfc" },
  development: { name: "Engineering", icon: "\u2699\uFE0F", color: "#34d399" },
  design: { name: "Design & Frontend", icon: "\u{1F3A8}", color: "#f472b6" },
  writing: { name: "Content & Docs", icon: "\u{1F4DD}", color: "#fbbf24" },
  quality: { name: "Quality & Security", icon: "\u{1F6E1}\uFE0F", color: "#f87171" },
};
