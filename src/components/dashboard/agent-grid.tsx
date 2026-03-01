import { agents, departments } from "@/lib/agents";
import { AgentCard } from "./agent-card";

export function AgentGrid() {
  const grouped = new Map<string, typeof agents>();
  for (const agent of agents) {
    const list = grouped.get(agent.department) ?? [];
    list.push(agent);
    grouped.set(agent.department, list);
  }

  return (
    <div className="space-y-8">
      {Array.from(grouped.entries()).map(([deptKey, members]) => {
        const dept = departments[deptKey];
        if (!dept) return null;

        return (
          <section key={deptKey}>
            <div className="flex items-center gap-2.5 mb-4 pb-2.5 border-b border-border">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-base"
                style={{
                  background: `${dept.color}20`,
                  color: dept.color,
                }}
              >
                {dept.icon}
              </div>
              <span
                className="text-xs font-semibold uppercase tracking-[1.5px]"
                style={{ color: dept.color }}
              >
                {dept.name}
              </span>
              <span className="text-xs text-text-dim font-mono ml-auto">
                {members.length} agent{members.length > 1 ? "s" : ""}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {members.map((agent) => (
                <AgentCard key={agent.id} agent={agent} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
