"use client";

import { useAccount, useChainId, useDisconnect } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import TerminalCard from "@/components/ui/terminal-card";

const CHAIN_NAMES: Record<number, string> = {
  1: "MAINNET",
  10: "OPTIMISM",
  137: "POLYGON",
  8453: "BASE",
  42161: "ARBITRUM",
};

const PERMISSIONS = [
  { label: "EXECUTE_TRADES",   value: "GRANTED",   color: "text-success" },
  { label: "READ_BALANCES",    value: "GRANTED",   color: "text-success" },
  { label: "EMERGENCY_REVOKE", value: "AVAILABLE", color: "text-cyan"    },
];

export default function WalletPanel() {
  const { address, isConnected, connector } = useAccount();
  const chainId = useChainId();
  const { disconnect } = useDisconnect();
  const { openConnectModal } = useConnectModal();

  const chainName = CHAIN_NAMES[chainId] ?? `CHAIN_${chainId}`;
  const shortAddress = address
    ? `${address.slice(0, 6)}...${address.slice(-4)}`
    : null;

  return (
    <TerminalCard label="wallet.json" className="h-full">
      {/* Connection status */}
      <div className="flex items-center gap-2">
        <span
          className={`h-1.5 w-1.5 rounded-full ${isConnected ? "animate-pulse bg-success" : "bg-danger/70"}`}
        />
        <span
          className={`font-mono text-sm font-black ${isConnected ? "text-success" : "text-danger/70"}`}
        >
          {isConnected ? "CONNECTED" : "DISCONNECTED"}
        </span>
      </div>

      {isConnected && address ? (
        <>
          {/* Address */}
          <div className="mt-3">
            <p className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
              ADDRESS
            </p>
            <p className="mt-1 font-mono text-xs text-cyan/70 break-all">
              {shortAddress}
            </p>
          </div>

          {/* Network */}
          <div className="mt-3 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
              NETWORK
            </span>
            <span className="border border-success/30 bg-success/5 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-success">
              {chainName}
            </span>
          </div>

          {/* Connector */}
          {connector && (
            <div className="mt-2 flex items-center justify-between">
              <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
                VIA
              </span>
              <span className="font-mono text-[10px] text-cyan/60 uppercase">
                {connector.name}
              </span>
            </div>
          )}

          {/* Divider */}
          <div className="section-divider my-4 text-[9px] uppercase">PERMISSIONS</div>

          {/* Delegated permissions */}
          <div className="flex flex-col gap-2.5">
            {PERMISSIONS.map((p) => (
              <div key={p.label} className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-muted-foreground">{p.label}</span>
                <span className={`font-mono text-[10px] ${p.color}`}>{p.value}</span>
              </div>
            ))}
          </div>

          {/* Disconnect button */}
          <button
            onClick={() => disconnect()}
            className="mt-5 w-full border border-danger/30 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-danger/60 transition-colors hover:border-danger hover:text-danger"
          >
            &gt; DISCONNECT WALLET
          </button>
        </>
      ) : (
        <>
          <p className="mt-3 font-mono text-[10px] text-muted-foreground/50">
            No wallet connected. Connect to enable agent execution.
          </p>
          <button
            onClick={openConnectModal}
            className="mt-5 w-full border border-cyan/40 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-cyan/60 transition-colors hover:border-cyan hover:text-cyan"
          >
            &gt; CONNECT WALLET
          </button>
        </>
      )}
    </TerminalCard>
  );
}
