import TerminalCard from "@/components/ui/terminal-card";
import { type ProtocolAlloc } from "@/lib/portfolio-data";

export default function ProtocolBreakdown({ protocols }: { protocols: ProtocolAlloc[] }) {
  return (
    <TerminalCard label="protocol_allocation.json" className="h-full">
      <div className="flex flex-col gap-4">
        {protocols.map((p) => (
          <div key={p.protocol} className="border-b border-cyan/6 pb-4 last:border-0 last:pb-0">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-foreground/80">{p.protocol}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-muted-foreground">{p.value}</span>
                <span className="font-mono text-[10px] text-cyan/70 w-10 text-right">
                  {p.percent.toFixed(1)}%
                </span>
              </div>
            </div>
            <div className="mt-1.5 h-1 w-full bg-cyan/10">
              <div
                className="h-1 bg-cyan/40 transition-all"
                style={{ width: `${p.percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </TerminalCard>
  );
}
