import { agents } from "@/lib/agents";
import { Users, Cpu, Shield, Palette } from "lucide-react";

export function QuickStats() {
  const total = agents.length;
  const engineering = agents.filter((a) => a.department === "development").length;
  const design = agents.filter((a) => a.department === "design").length;
  const quality = agents.filter((a) => a.department === "quality").length;

  const stats = [
    {
      label: "Total Agents",
      value: total,
      icon: Users,
      color: "text-accent",
    },
    {
      label: "Engineering",
      value: engineering,
      icon: Cpu,
      color: "text-green",
    },
    {
      label: "Design",
      value: design,
      icon: Palette,
      color: "text-pink",
    },
    {
      label: "Quality",
      value: quality,
      icon: Shield,
      color: "text-red",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="bg-surface border border-border rounded-2xl p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <stat.icon className={`w-4 h-4 ${stat.color}`} />
            <span className="text-[10px] uppercase tracking-wider text-text-dim">
              {stat.label}
            </span>
          </div>
          <p className={`text-2xl font-bold font-mono ${stat.color}`}>
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
}
