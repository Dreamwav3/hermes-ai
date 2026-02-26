import TerminalCard from "@/components/ui/terminal-card";
import { type Holding } from "@/lib/portfolio-data";

const COLS = ["ASSET", "BALANCE", "VALUE", "24H CHG", "PORTFOLIO %"] as const;

export default function HoldingsTable({ holdings }: { holdings: Holding[] }) {
  const action = (
    <span className="font-mono text-[9px] text-cyan/50">
      {holdings.length} ASSETS
    </span>
  );

  return (
    <TerminalCard label="holdings.json" action={action} className="h-full">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              {COLS.map((col) => (
                <th
                  key={col}
                  className="border-b border-cyan/10 pb-3 text-left font-mono text-[9px] uppercase tracking-widest text-cyan/30"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {holdings.map((h) => (
              <tr
                key={h.id}
                className="border-b border-cyan/6 transition-colors hover:bg-cyan/[0.03]"
              >
                {/* Asset */}
                <td className="py-3 pr-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 shrink-0 rounded-none"
                      style={{ backgroundColor: h.color }}
                    />
                    <div>
                      <p className="font-mono text-xs font-semibold text-foreground">
                        {h.symbol}
                      </p>
                      <p className="font-mono text-[9px] text-muted-foreground">{h.asset}</p>
                    </div>
                  </div>
                </td>

                {/* Balance */}
                <td className="py-3 pr-4 font-mono text-xs text-foreground/80">
                  {h.balance}
                </td>

                {/* Value */}
                <td className="py-3 pr-4 font-mono text-xs font-semibold text-foreground">
                  {h.value}
                </td>

                {/* 24h change */}
                <td className={`py-3 pr-4 font-mono text-xs ${h.change24hDirection === "positive" ? "text-success" : "text-danger"}`}>
                  {h.change24h}
                </td>

                {/* Portfolio % with mini bar */}
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1 w-16 bg-cyan/10">
                      <div
                        className="h-1 bg-cyan/40"
                        style={{ width: `${Math.min(h.portfolioPercent * 2.5, 100)}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-cyan/70">
                      {h.portfolioPercent.toFixed(1)}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </TerminalCard>
  );
}
