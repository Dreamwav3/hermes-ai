"use client";

import { useState } from "react";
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
import { type ChartDataPoint } from "@/lib/dashboard-data";

/* ── Custom Tooltip ─────────────────────────────────────── */
interface TooltipPayload {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipPayload) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bracket-box terminal border border-cyan/30 px-3 py-2">
      <p className="font-mono text-[9px] uppercase tracking-widest text-cyan/50">{label}</p>
      <p className="font-mono text-sm font-bold text-cyan">
        ${payload[0].value?.toLocaleString()}
      </p>
    </div>
  );
}

/* ── Time range tabs ─────────────────────────────────────── */
const TIME_RANGES = ["7D", "30D", "90D", "ALL"] as const;
type TimeRange = (typeof TIME_RANGES)[number];

/* ─────────────────────────────────────────────────────────── */

export default function PerformanceChart({
  data,
  height = 280,
}: {
  data: ChartDataPoint[];
  height?: number;
}) {
  // TODO Phase 3: filter data by selected time range
  const [activeRange, setActiveRange] = useState<TimeRange>("30D");

  return (
    <TerminalCard
      label="portfolio_performance.chart"
      className="h-full"
      action={
        <div className="flex items-center gap-1">
          {TIME_RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setActiveRange(r)}
              className={`px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest transition-colors ${
                activeRange === r
                  ? "border-b border-cyan text-cyan"
                  : "text-muted-foreground hover:text-cyan/70"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      }
    >
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart data={data} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="#00d4ff" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}    />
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
            tick={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: 9,
              fill: "rgba(0,212,255,0.3)",
            }}
            tickMargin={8}
            interval={4}
          />

          <YAxis
            tickLine={false}
            axisLine={false}
            tick={{
              fontFamily: "var(--font-geist-mono)",
              fontSize: 9,
              fill: "rgba(0,212,255,0.3)",
            }}
            tickMargin={8}
            width={58}
            tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
          />

          <Tooltip
            cursor={{ stroke: "rgba(0,212,255,0.2)", strokeWidth: 1, strokeDasharray: "4 4" }}
            content={<CustomTooltip />}
          />

          <Area
            type="monotone"
            dataKey="value"
            stroke="#00d4ff"
            strokeWidth={2}
            fill="url(#chartGradient)"
            dot={false}
            activeDot={{
              r: 4,
              fill: "#00d4ff",
              stroke: "#0d0d14",
              strokeWidth: 2,
            }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </TerminalCard>
  );
}
