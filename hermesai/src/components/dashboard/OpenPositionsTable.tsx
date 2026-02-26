import TerminalCard from "@/components/ui/terminal-card";
import { Activity } from "lucide-react";
import { type Position } from "@/lib/dashboard-data";

function EmptyState() {
  return (
    <div className="flex min-h-[180px] items-center justify-center">
      <div className="bracket-box flex flex-col items-center gap-3 border border-dashed border-cyan/15 px-12 py-8 text-center">
        <Activity className="h-8 w-8 text-cyan/20" />
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground/40">
          // NO OPEN POSITIONS
        </p>
        <p className="font-mono text-[10px] text-cyan/20">
          &gt; AGENT SCANNING MARKETS
          <span className="cursor-blink ml-1" />
        </p>
      </div>
    </div>
  );
}

const COLS = ["ASSET", "SIDE", "SIZE", "ENTRY", "CURRENT", "P&L", "AGE"] as const;

export default function OpenPositionsTable({
  positions,
}: {
  positions: Position[];
}) {
  const action = (
    <span className="font-mono text-[9px] text-cyan/50">
      {positions.length} OPEN
    </span>
  );

  return (
    <TerminalCard label="open_positions.json" action={action}>
      {positions.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                {COLS.map((col) => (
                  <th
                    key={col}
                    className="border-b border-cyan/10 pb-3 text-left font-mono text-[9px] uppercase tracking-widest text-cyan/30 first:pl-0 last:pr-0"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {positions.map((pos) => (
                <tr
                  key={pos.id}
                  className="border-b border-cyan/6 transition-colors hover:bg-cyan/[0.03]"
                >
                  {/* Asset + Protocol */}
                  <td className="py-3 pr-4">
                    <p className="font-mono text-xs font-semibold text-foreground">
                      {pos.asset}
                    </p>
                    <p className="font-mono text-[9px] text-muted-foreground">
                      {pos.protocol}
                    </p>
                  </td>

                  {/* Side badge */}
                  <td className="py-3 pr-4">
                    <span
                      className={`inline-block border px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-widest ${
                        pos.side === "LONG"
                          ? "border-success/30 bg-success/5 text-success"
                          : "border-danger/30 bg-danger/5 text-danger"
                      }`}
                    >
                      {pos.side}
                    </span>
                  </td>

                  {/* Numeric cells */}
                  <td className="py-3 pr-4 font-mono text-xs text-foreground/80">{pos.size}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-foreground/80">{pos.entryPrice}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-foreground/80">{pos.currentPrice}</td>

                  {/* P&L */}
                  <td className="py-3 pr-4">
                    <p
                      className={`font-mono text-xs font-semibold ${
                        pos.pnlDirection === "positive" ? "text-success" : "text-danger"
                      }`}
                    >
                      {pos.pnl}
                    </p>
                    <p
                      className={`font-mono text-[9px] ${
                        pos.pnlDirection === "positive" ? "text-success/60" : "text-danger/60"
                      }`}
                    >
                      {pos.pnlPercent}
                    </p>
                  </td>

                  {/* Age */}
                  <td className="py-3 font-mono text-[10px] text-muted-foreground">
                    {pos.age}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </TerminalCard>
  );
}
