import TerminalCard from "@/components/ui/terminal-card";

const RISK_ROWS = [
  { label: "STOP_LOSS_THRESHOLD", value: "-5.00%",    highlight: false },
  { label: "MAX_DRAWDOWN",        value: "-15.00%",   highlight: false },
  { label: "MAX_POSITION_SIZE",   value: "$50,000",   highlight: false },
  { label: "MAX_OPEN_POSITIONS",  value: "10",        highlight: false },
  { label: "CORRELATION_LIMIT",   value: "0.80",      highlight: false },
  { label: "EMERGENCY_STOP",      value: "ENABLED ✓", highlight: true  },
];

export default function RiskParamsPanel() {
  return (
    <TerminalCard label="risk_params.json" className="h-full">
      <p className="mb-4 font-mono text-[9px] text-muted-foreground/50">
        // DISPLAY ONLY — interactive editing in Phase 3
      </p>

      <div className="flex flex-col gap-3">
        {RISK_ROWS.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4">
            <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
              {row.label}
            </span>
            <span
              className={`border px-3 py-1 font-mono text-[10px] text-right ${
                row.highlight
                  ? "border-success/30 bg-success/5 text-success"
                  : "border-cyan/20 bg-cyan/[0.03] text-cyan/80"
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <button className="mt-5 w-full border border-cyan/40 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-cyan/60 transition-colors hover:border-cyan hover:text-cyan">
        &gt; SAVE RISK PARAMS
      </button>
    </TerminalCard>
  );
}
