import TerminalCard from "@/components/ui/terminal-card";

const CONFIG_ROWS = [
  { label: "MAX_TRADE_SIZE",       value: "$10,000"                    },
  { label: "GAS_LIMIT",            value: "300,000 GWEI"               },
  { label: "SLIPPAGE_TOLERANCE",   value: "0.50%"                      },
  { label: "EXECUTION_FREQUENCY",  value: "5 min"                      },
  { label: "DEX_PRIORITY",         value: "Uniswap → Curve → Balancer" },
  { label: "LENDING_PROTOCOLS",    value: "Aave v3, Compound v3"       },
];

export default function AgentConfigPanel() {
  return (
    <TerminalCard label="agent_config.json" className="h-full">
      {/* Note */}
      <p className="mb-4 font-mono text-[9px] text-muted-foreground/50">
        // DISPLAY ONLY — interactive editing in Phase 3
      </p>

      <div className="flex flex-col gap-3">
        {CONFIG_ROWS.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4">
            <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
              {row.label}
            </span>
            <span className="border border-cyan/20 bg-cyan/[0.03] px-3 py-1 font-mono text-[10px] text-cyan/80 text-right">
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <button className="mt-5 w-full border border-cyan/40 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-cyan/60 transition-colors hover:border-cyan hover:text-cyan">
        &gt; SAVE CONFIG
      </button>
    </TerminalCard>
  );
}
