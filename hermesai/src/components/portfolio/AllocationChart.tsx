"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import TerminalCard from "@/components/ui/terminal-card";
import { type AllocationSegment } from "@/lib/portfolio-data";

interface TooltipPayload {
  active?: boolean;
  payload?: Array<{ name: string; value: number; payload: AllocationSegment }>;
}

function CustomTooltip({ active, payload }: TooltipPayload) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  const total = 142830;
  const pct = ((d.value / total) * 100).toFixed(1);
  return (
    <div className="bracket-box terminal border border-cyan/30 px-3 py-2">
      <p className="font-mono text-[9px] uppercase tracking-widest" style={{ color: d.color }}>
        {d.name}
      </p>
      <p className="font-mono text-sm font-bold text-foreground">
        ${d.value.toLocaleString()}
      </p>
      <p className="font-mono text-[9px] text-muted-foreground">{pct}% of portfolio</p>
    </div>
  );
}

export default function AllocationChart({ data }: { data: AllocationSegment[] }) {
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <TerminalCard label="allocation.chart" className="h-full">
      {/* Donut chart with centered label */}
      <div className="relative flex items-center justify-center">
        <ResponsiveContainer width="100%" height={200}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={62}
              outerRadius={96}
              paddingAngle={2}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} opacity={0.85} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label — absolute positioned */}
        <div className="pointer-events-none absolute flex flex-col items-center">
          <span className="font-mono text-base font-black text-foreground">
            ${(total / 1000).toFixed(1)}k
          </span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-cyan/40">
            TOTAL
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-2 flex flex-col gap-2">
        {data.map((d) => {
          const pct = ((d.value / total) * 100).toFixed(1);
          return (
            <div key={d.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-none" style={{ backgroundColor: d.color }} />
                <span className="font-mono text-[10px] text-foreground/80">{d.name}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] text-muted-foreground">
                  ${d.value.toLocaleString()}
                </span>
                <span className="font-mono text-[10px] text-cyan/60 w-10 text-right">
                  {pct}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </TerminalCard>
  );
}
