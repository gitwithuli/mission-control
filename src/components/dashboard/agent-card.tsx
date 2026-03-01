import type { AgentMeta } from "@/lib/agents";

export function AgentCard({ agent }: { agent: AgentMeta }) {
  const screenContent = agent.screenLines.join("\n");

  return (
    <div className="bg-surface-2 border border-border rounded-2xl p-5 hover:border-accent hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all cursor-default group">
      <div className="flex items-start gap-3.5 mb-3.5">
        <div
          className="w-12 h-12 rounded-[14px] flex items-center justify-center text-[22px] shrink-0 relative"
          style={{ background: `${agent.color}20` }}
        >
          {agent.emoji}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-sm font-semibold truncate">{agent.name}</div>
          <div className="text-[11px] text-text-dim uppercase tracking-wide">
            {agent.role}
          </div>
        </div>
      </div>

      <div className="bg-surface-3 border border-border rounded-lg p-2.5 mb-2 min-h-[56px] relative">
        <pre className="font-mono text-[10px] leading-relaxed text-green opacity-90 whitespace-pre-wrap text-text-dim">
          {screenContent}
          <span className="inline-block w-1.5 h-3 bg-green animate-[blink_1s_step-end_infinite] align-middle ml-0.5" />
        </pre>
      </div>

      <div className="flex items-center justify-between mt-2.5">
        <div className="flex items-center gap-2">
          <div className="flex flex-wrap gap-1">
            {agent.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="px-1.5 py-0.5 rounded text-[9px] bg-surface-3 border border-border text-text-dim"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
