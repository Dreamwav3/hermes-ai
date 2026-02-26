import TerminalCard from "@/components/ui/terminal-card";
import { Terminal } from "lucide-react";
import { type ActivityEvent } from "@/lib/dashboard-data";

const EVENT_DOT: Record<ActivityEvent["type"], string> = {
  TRADE:     "bg-cyan",
  SIGNAL:    "bg-purple",
  REBALANCE: "bg-success",
  SYSTEM:    "bg-muted-foreground",
  ERROR:     "bg-danger",
};

function LiveIndicator() {
  return (
    <div className="flex items-center gap-1.5">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success" />
      <span className="font-mono text-[9px] text-success/60">LIVE</span>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex min-h-[180px] items-center justify-center">
      <div className="bracket-box flex flex-col items-center gap-3 border border-dashed border-cyan/15 px-10 py-8 text-center">
        <Terminal className="h-8 w-8 text-cyan/20" />
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground/40">
          // AWAITING EVENTS
        </p>
        <p className="font-mono text-[10px] text-cyan/20">
          &gt; AGENT INITIALIZED. STANDING BY
          <span className="cursor-blink ml-1" />
        </p>
      </div>
    </div>
  );
}

export default function ActivityFeed({
  events,
}: {
  events: ActivityEvent[];
}) {
  return (
    <TerminalCard label="signal_feed.log" action={<LiveIndicator />} className="h-full">
      {events.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="relative">
          <div className="flex flex-col">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="flex gap-3 border-b border-cyan/6 py-2.5 last:border-0"
              >
                {/* Type dot — square for brutalist feel */}
                <div className="mt-1 shrink-0">
                  <span
                    className={`block h-1.5 w-1.5 rounded-none ${EVENT_DOT[ev.type]}`}
                  />
                </div>

                {/* Message + txHash */}
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] leading-relaxed text-foreground/80">
                    {ev.message}
                  </p>
                  {ev.txHash && (
                    <p className="mt-0.5 font-mono text-[9px] text-muted-foreground/40">
                      tx: {ev.txHash}
                    </p>
                  )}
                </div>

                {/* Timestamp */}
                <span className="shrink-0 font-mono text-[10px] text-muted-foreground/40">
                  {ev.timestamp}
                </span>
              </div>
            ))}
          </div>

          {/* Fade mask at bottom */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-card to-transparent" />
        </div>
      )}
    </TerminalCard>
  );
}
