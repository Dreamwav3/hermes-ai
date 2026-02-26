"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import TerminalCard from "@/components/ui/terminal-card";
import { type ComparisonPoint } from "@/lib/strategies-data";

/* ─── Custom tooltip ─────────────────────────────────────── */

interface TooltipPayload {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipPayload) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bracket-box terminal border border-cyan/30 px-3 py-2 space-y-1">
      <p className="font-mono text-[9px] uppercase tracking-widest text-cyan/50">{label}</p>
      {payload.map((p) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-none" style={{ backgroundColor: p.color }} />
          <span className="font-mono text-[10px]" style={{ color: p.color }}>
            {p.name}: +{p.value.toFixed(1)}%
          </span>
        </div>
      ))}
    </div>
  );
}

/* ─── Legend ─────────────────────────────────────────────── */

const LINES = [
  { key: "momentum",   label: "MOMENTUM_V2",    color: "#00d4ff" },
  { key: "meanRevert", label: "MEAN_REVERT_V1", color: "#7c3aed" },
  { key: "gridAlpha",  label: "GRID_ALPHA",     color: "#10b981" },
] as const;

function ChartLegend() {
  return (
    <div className="flex items-center gap-4">
      {LINES.map((l) => (
        <div key={l.key} className="flex items-center gap-1.5">
          <span className="h-1.5 w-3 rounded-none" style={{ backgroundColor: l.color }} />
          <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: l.color }}>
            {l.label}
          </span>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */

export default function StrategyComparisonChart({
  data,
  height = 240,
}: {
  data: ComparisonPoint[];
  height?: number;
}) {
  return (
    <TerminalCard label="performance_comparison.chart" action={<ChartLegend />}>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="4 4"
            stroke="rgba(0,212,255,0.06)"
            vertical={false}
          />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tick={{ fontFamily: "var(--font-geist-mono)", fontSize: 9, fill: "rgba(0,212,255,0.3)" }}
            tickMargin={8}
            interval={4}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{ fontFamily: "var(--font-geist-mono)", fontSize: 9, fill: "rgba(0,212,255,0.3)" }}
            tickMargin={8}
            width={44}
            tickFormatter={(v: number) => `+${v}%`}
          />
          <Tooltip
            cursor={{ stroke: "rgba(0,212,255,0.15)", strokeWidth: 1, strokeDasharray: "4 4" }}
            content={<CustomTooltip />}
          />
          {LINES.map((l) => (
            <Line
              key={l.key}
              type="monotone"
              dataKey={l.key}
              stroke={l.color}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 3, fill: l.color, stroke: "#0d0d14", strokeWidth: 2 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </TerminalCard>
  );
}
