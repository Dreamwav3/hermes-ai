import WalletPanel from "@/components/settings/WalletPanel";
import AgentConfigPanel from "@/components/settings/AgentConfigPanel";
import RiskParamsPanel from "@/components/settings/RiskParamsPanel";
import NotificationPanel from "@/components/settings/NotificationPanel";

export default function SettingsPage() {
  return (
    <div className="space-y-5">

      {/* Page header */}
      <div className="flex items-start justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-widest text-cyan/40">
            // HERMESAI_SETTINGS — v0.1.0
          </p>
          <h1 className="mt-1 font-mono text-2xl font-black uppercase tracking-tight">
            SYSTEM CONFIG
          </h1>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] text-muted-foreground/40">
            <span className="text-cyan/30">CONFIG_VERSION:</span> 1.0.0
          </p>
          <p className="font-mono text-[10px] text-muted-foreground/40">
            <span className="text-cyan/30">LAST_SAVED:</span> 14m ago
          </p>
        </div>
      </div>

      {/* Row 1: Wallet + Agent config */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <WalletPanel />
        </div>
        <div className="lg:col-span-2">
          <AgentConfigPanel />
        </div>
      </div>

      {/* Row 2: Risk params + Notifications */}
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RiskParamsPanel />
        </div>
        <div className="lg:col-span-1">
          <NotificationPanel />
        </div>
      </div>

    </div>
  );
}
