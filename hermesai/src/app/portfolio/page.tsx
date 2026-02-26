import StatCards from "@/components/dashboard/StatCards";
import AllocationChart from "@/components/portfolio/AllocationChart";
import HoldingsTable from "@/components/portfolio/HoldingsTable";
import PnLHistoryChart from "@/components/portfolio/PnLHistoryChart";
import ProtocolBreakdown from "@/components/portfolio/ProtocolBreakdown";
import {
  PORTFOLIO_STAT_CARDS,
  ALLOCATION_DATA,
  HOLDINGS,
  PNL_HISTORY,
  PROTOCOL_BREAKDOWN,
} from "@/lib/portfolio-data";

export default function PortfolioPage() {
  return (
    <div className="space-y-5">

      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-cyan/40">
            // HERMESAI_PORTFOLIO — v0.1.0
          </p>
          <h1 className="mt-1 font-mono text-2xl font-black uppercase tracking-tight">
            ASSET MATRIX
          </h1>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] text-muted-foreground/40">
            <span className="text-cyan/30">ASSETS:</span> 8 TOKENS
          </p>
          <p className="font-mono text-[10px] text-muted-foreground/40">
            <span className="text-cyan/30">PROTOCOLS:</span> 5 ACTIVE
          </p>
        </div>
      </div>

      {/* Row 1: Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCards cards={PORTFOLIO_STAT_CARDS} />
      </div>

      {/* Row 2: Allocation donut + Holdings table */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <AllocationChart data={ALLOCATION_DATA} />
        </div>
        <div className="lg:col-span-2">
          <HoldingsTable holdings={HOLDINGS} />
        </div>
      </div>

      {/* Row 3: P&L history + Protocol breakdown */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <PnLHistoryChart data={PNL_HISTORY} />
        </div>
        <div className="lg:col-span-1">
          <ProtocolBreakdown protocols={PROTOCOL_BREAKDOWN} />
        </div>
      </div>

    </div>
  );
}
