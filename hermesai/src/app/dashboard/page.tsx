import StatCards from "@/components/dashboard/StatCards";
import PerformanceChart from "@/components/dashboard/PerformanceChart";
import AgentStatusPanel from "@/components/dashboard/AgentStatusPanel";
import OpenPositionsTable from "@/components/dashboard/OpenPositionsTable";
import ActivityFeed from "@/components/dashboard/ActivityFeed";
import NetworkBadge from "@/components/dashboard/NetworkBadge";
import {
  STAT_CARDS_DATA,
  CHART_DATA,
  AGENT_STATUS_DATA,
  OPEN_POSITIONS_DATA,
  ACTIVITY_FEED_DATA,
} from "@/lib/dashboard-data";

export default function DashboardPage() {
  return (
    <div className="space-y-5">

      {/* ── Page header ──────────────────────────────────── */}
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-cyan/40">
            // HERMESAI_DASHBOARD — v0.1.0
          </p>
          <h1 className="mt-1 font-mono text-2xl font-black uppercase tracking-tight">
            COMMAND CENTER
          </h1>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] text-muted-foreground/40">
            <span className="text-cyan/30">BLOCK:</span> 21,842,901
          </p>
          <p className="font-mono text-[10px] text-muted-foreground/40">
            <span className="text-cyan/30">NETWORK:</span>{" "}
            <NetworkBadge />
          </p>
        </div>
      </div>

      {/* ── Row 1: Stat cards ────────────────────────────── */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCards cards={STAT_CARDS_DATA} />
      </div>

      {/* ── Row 2: Chart + Agent status ──────────────────── */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PerformanceChart data={CHART_DATA} />
        </div>
        <div className="lg:col-span-1">
          <AgentStatusPanel
            agentName={AGENT_STATUS_DATA.agentName}
            agentStatus={AGENT_STATUS_DATA.agentStatus}
            items={AGENT_STATUS_DATA.items}
          />
        </div>
      </div>

      {/* ── Row 3: Positions + Activity ──────────────────── */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <OpenPositionsTable positions={OPEN_POSITIONS_DATA} />
        </div>
        <div className="lg:col-span-1">
          <ActivityFeed events={ACTIVITY_FEED_DATA} />
        </div>
      </div>

    </div>
  );
}
