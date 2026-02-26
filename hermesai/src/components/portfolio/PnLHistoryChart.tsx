"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import TerminalCard from "@/components/ui/terminal-card";
import { type PnLDataPoint } from "@/lib/portfolio-data";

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
            {p.name === "unrealized" ? "UNREALIZED" : "REALIZED"}: ${p.value.toLocaleString()}
          </span>
        </div>
      ))}
    </div>
  );
}

function ChartLegend() {
  return (
    <div className="flex items-center gap-4">
      {[
        { color: "#00d4ff", label: "UNREALIZED" },
        { color: "#7c3aed", label: "REALIZED"   },
      ].map((l) => (
        <div key={l.label} className="flex items-center gap-1.5">
          <span className="h-1.5 w-3 rounded-none" style={{ backgroundColor: l.color }} />
          <span className="font-mono text-[9px] uppercase tracking-widest" style={{ color: l.color }}>
            {l.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function PnLHistoryChart({
  data,
  height = 240,
}: {
  data: PnLDataPoint[];
  height?: number;
}) {
  return (
    <TerminalCard label="pnl_history.chart" action={<ChartLegend />}>
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="unrealizedGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00d4ff" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}   />
            </linearGradient>
            <linearGradient id="realizedGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#7c3aed" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0}   />
            </linearGradient>
          </defs>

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
            width={52}
            tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip
            cursor={{ stroke: "rgba(0,212,255,0.15)", strokeWidth: 1, strokeDasharray: "4 4" }}
            content={<CustomTooltip />}
          />

          <Area
            type="monotone"
            dataKey="unrealized"
            stroke="#00d4ff"
            strokeWidth={2}
            fill="url(#unrealizedGradient)"
            dot={false}
            activeDot={{ r: 3, fill: "#00d4ff", stroke: "#0d0d14", strokeWidth: 2 }}
          />
          <Area
            type="monotone"
            dataKey="realized"
            stroke="#7c3aed"
            strokeWidth={2}
            fill="url(#realizedGradient)"
            dot={false}
            activeDot={{ r: 3, fill: "#7c3aed", stroke: "#0d0d14", strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </TerminalCard>
  );
}
