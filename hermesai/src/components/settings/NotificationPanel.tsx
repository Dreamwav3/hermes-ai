import TerminalCard from "@/components/ui/terminal-card";

// TODO Phase 3: make these interactive toggles with useState
const NOTIFICATIONS = [
  { label: "TRADE_EXECUTIONS", enabled: true  },
  { label: "SIGNAL_ALERTS",    enabled: true  },
  { label: "ERROR_ALERTS",     enabled: true  },
  { label: "GAS_SPIKES",       enabled: false },
  { label: "DAILY_REPORT",     enabled: true  },
  { label: "WEEKLY_SUMMARY",   enabled: false },
];

export default function NotificationPanel() {
  return (
    <TerminalCard label="notifications.json" className="h-full">
      <p className="mb-4 font-mono text-[9px] text-muted-foreground/50">
        // STATIC — interactive toggles in Phase 3
      </p>

      <div className="flex flex-col gap-3">
        {NOTIFICATIONS.map((n) => (
          <div
            key={n.label}
            className="flex items-center justify-between border-b border-cyan/6 pb-3 last:border-0 last:pb-0"
          >
            <span className="font-mono text-[10px] text-muted-foreground">{n.label}</span>
            <span
              className={`font-mono text-[10px] font-semibold ${
                n.enabled ? "text-success" : "text-muted-foreground/40"
              }`}
            >
              {n.enabled ? "[ENABLED]" : "[DISABLED]"}
            </span>
          </div>
        ))}
      </div>
    </TerminalCard>
  );
}
