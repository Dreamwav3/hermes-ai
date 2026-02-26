import TerminalCard from "@/components/ui/terminal-card";
import { type AgentStatusData } from "@/lib/dashboard-data";

const STATUS_COLOR: Record<string, string> = {
  active:  "bg-cyan",
  warning: "bg-amber-400",
  error:   "bg-danger",
  idle:    "bg-muted-foreground",
};

const AGENT_STATUS_COLOR: Record<string, string> = {
  ACTIVE:  "text-success",
  STANDBY: "text-muted-foreground",
  PAUSED:  "text-amber-400",
  ERROR:   "text-danger",
};

export default function AgentStatusPanel({
  agentName,
  agentStatus,
  items,
}: AgentStatusData) {
  const isActive = agentStatus === "ACTIVE";

  return (
    <TerminalCard label="agent_status.json" className="h-full">
      {/* Status badge */}
      <div className="flex items-center gap-2">
        <span
          className={`font-mono text-lg font-black uppercase ${AGENT_STATUS_COLOR[agentStatus]} ${isActive ? "glow-cyan-sm" : ""}`}
        >
          {agentStatus}
        </span>
        {isActive && <span className="cursor-blink" />}
      </div>

      {/* Agent name */}
      <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {agentName}
      </p>

      {/* Divider */}
      <div className="section-divider my-4 uppercase text-[9px]">METRICS</div>

      {/* Metrics list */}
      <div className="flex flex-col gap-2.5">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between">
            <span className="font-mono text-[10px] text-muted-foreground">
              {item.label}
            </span>
            <div className="flex items-center gap-1.5">
              <span
                className={`h-1.5 w-1.5 rounded-none ${STATUS_COLOR[item.status] ?? "bg-muted-foreground"}`}
              />
              <span className="font-mono text-[10px] text-cyan/80">
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Action button */}
      <button className="mt-5 w-full border border-cyan/40 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-cyan transition-colors hover:border-cyan hover:bg-cyan/8">
        {isActive ? "> PAUSE AGENT" : "> ACTIVATE AGENT"}
      </button>
    </TerminalCard>
  );
}
