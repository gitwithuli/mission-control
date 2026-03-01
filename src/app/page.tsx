import { GatewayStatusCard } from "@/components/dashboard/gateway-status-card";
import { QuickStats } from "@/components/dashboard/quick-stats";
import { AgentGrid } from "@/components/dashboard/agent-grid";

export default function DashboardPage() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GatewayStatusCard />
        <div className="lg:col-span-2">
          <QuickStats />
        </div>
      </div>
      <AgentGrid />
    </div>
  );
}
