"use client";

import { useState } from "react";
import TerminalCard from "@/components/ui/terminal-card";
import { type Strategy, type ActivityEvent } from "@/lib/strategies-data";

/* ─── Helpers ─────────────────────────────────────────────── */

const STATUS_STYLE: Record<Strategy["status"], string> = {
  ACTIVE:      "border-success/30 bg-success/5 text-success",
  PAUSED:      "border-amber-400/30 bg-amber-400/5 text-amber-400",
  BACKTESTING: "border-purple/30 bg-purple/5 text-purple",
  ERROR:       "border-danger/30 bg-danger/5 text-danger",
};

const RISK_COLOR: Record<Strategy["riskLevel"], string> = {
  LOW:    "text-success",
  MEDIUM: "text-amber-400",
  HIGH:   "text-danger",
};

const METRIC_DOT: Record<string, string> = {
  active:  "bg-cyan",
  warning: "bg-amber-400",
  error:   "bg-danger",
  idle:    "bg-muted-foreground",
};

const EVENT_DOT: Record<ActivityEvent["type"], string> = {
  TRADE:     "bg-cyan",
  SIGNAL:    "bg-purple",
  REBALANCE: "bg-success",
  SYSTEM:    "bg-muted-foreground",
  ERROR:     "bg-danger",
};

/* ─── Detail panel ────────────────────────────────────────── */

function DetailPanel({ strategy }: { strategy: Strategy }) {
  return (
    <div className="flex-1 overflow-y-auto pl-5">
      {/* Name + status */}
      <div className="flex items-center gap-3">
        <span className="font-mono text-sm font-black uppercase tracking-tight text-foreground">
          {strategy.name}
        </span>
        <span className={`border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest ${STATUS_STYLE[strategy.status]}`}>
          {strategy.status}
        </span>
        <span className={`ml-auto font-mono text-[9px] uppercase tracking-widest ${RISK_COLOR[strategy.riskLevel]}`}>
          RISK: {strategy.riskLevel}
        </span>
      </div>

      <p className="mt-2 font-mono text-[10px] leading-relaxed text-muted-foreground">
        {strategy.description}
      </p>

      {/* Params */}
      <div className="section-divider my-4 text-[9px] uppercase">PARAMETERS</div>
      <div className="flex flex-col gap-2">
        {strategy.parameters.map((p) => (
          <div key={p.label} className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-muted-foreground">{p.label}</span>
            <div className="flex items-center gap-1.5">
              {p.status && (
                <span className={`h-1.5 w-1.5 rounded-none ${METRIC_DOT[p.status] ?? "bg-muted-foreground"}`} />
              )}
              <span className="font-mono text-[10px] text-cyan/80">{p.value}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Rules */}
      <div className="section-divider my-4 text-[9px] uppercase">RULES</div>
      <div className="flex flex-col gap-2.5">
        {strategy.rules.map((rule, i) => (
          <div key={i} className="border-l-2 border-cyan/20 pl-3">
            <p className="font-mono text-[10px] text-cyan/60">{rule.condition}</p>
            <p className="mt-0.5 font-mono text-[10px] text-foreground/80">→ {rule.action}</p>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="section-divider my-4 text-[9px] uppercase">RECENT ACTIVITY</div>
      <div className="flex flex-col">
        {strategy.recentTrades.map((ev) => (
          <div key={ev.id} className="flex gap-2.5 border-b border-cyan/6 py-2 last:border-0">
            <div className="mt-1 shrink-0">
              <span className={`block h-1.5 w-1.5 rounded-none ${EVENT_DOT[ev.type]}`} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] leading-relaxed text-foreground/80">{ev.message}</p>
              {ev.txHash && (
                <p className="font-mono text-[9px] text-muted-foreground/40">tx: {ev.txHash}</p>
              )}
            </div>
            <span className="shrink-0 font-mono text-[9px] text-muted-foreground/40">{ev.timestamp}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Strategy Browser ────────────────────────────────────── */

export default function StrategyBrowser({ strategies }: { strategies: Strategy[] }) {
  const [selectedId, setSelectedId] = useState(strategies[0]?.id ?? "");
  const selected = strategies.find((s) => s.id === selectedId) ?? strategies[0];

  return (
    <TerminalCard label="strategy_registry.json" className="h-full">
      <div className="flex gap-0 -m-5">
        {/* Left: strategy list */}
        <div className="w-[38%] shrink-0 border-r border-cyan/15">
          {/* New strategy button */}
          <div className="border-b border-cyan/10 p-3">
            <button className="w-full border border-dashed border-cyan/30 py-2 font-mono text-[10px] uppercase tracking-widest text-cyan/40 transition-colors hover:border-cyan/50 hover:text-cyan/60">
              + NEW STRATEGY
            </button>
          </div>

          {/* Strategy list */}
          {strategies.map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedId(s.id)}
              className={`w-full border-l-2 px-4 py-3 text-left transition-colors hover:bg-cyan/[0.03] ${
                selectedId === s.id ? "border-cyan bg-cyan/[0.04]" : "border-transparent"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-foreground">{s.name}</span>
                <span className={`shrink-0 border px-1 py-0.5 font-mono text-[8px] uppercase tracking-widest ${STATUS_STYLE[s.status]}`}>
                  {s.status}
                </span>
              </div>
              <div className="mt-1 flex items-center gap-3">
                <span className={`font-mono text-[10px] ${s.pnlDirection === "positive" ? "text-success" : "text-danger"}`}>
                  {s.pnl}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  WR: {s.winRate}
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Right: detail panel */}
        <div className="flex-1 overflow-hidden p-5">
          {selected && <DetailPanel strategy={selected} />}
        </div>
      </div>
    </TerminalCard>
  );
}
