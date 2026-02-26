import StatCards from "@/components/dashboard/StatCards";
import StrategyBrowser from "@/components/strategies/StrategyBrowser";
import StrategyComparisonChart from "@/components/strategies/StrategyComparisonChart";
import {
  STRATEGY_STAT_CARDS,
  STRATEGIES,
  COMPARISON_DATA,
} from "@/lib/strategies-data";

export default function StrategiesPage() {
  return (
    <div className="space-y-5">

      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-cyan/40">
            // HERMESAI_STRATEGIES — v0.1.0
          </p>
          <h1 className="mt-1 font-mono text-2xl font-black uppercase tracking-tight">
            STRATEGY MATRIX
          </h1>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] text-muted-foreground/40">
            <span className="text-cyan/30">DEPLOYED:</span> 3 STRATEGIES
          </p>
          <p className="font-mono text-[10px] text-muted-foreground/40">
            <span className="text-cyan/30">ENGINE:</span> MOMENTUM_V2
          </p>
        </div>
      </div>

      {/* Row 1: Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCards cards={STRATEGY_STAT_CARDS} />
      </div>

      {/* Row 2: Strategy browser */}
      <StrategyBrowser strategies={STRATEGIES} />

      {/* Row 3: Comparison chart */}
      <StrategyComparisonChart data={COMPARISON_DATA} />

    </div>
  );
}
