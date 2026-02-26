"use client";

import { Zap } from "lucide-react";
import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex h-14 items-center justify-between border-b border-cyan/15 bg-background/90 px-6 backdrop-blur-sm">

      {/* Logo */}
      <Link href="/" className="flex select-none items-center gap-2.5">
        <div className="flex h-7 w-7 items-center justify-center border border-cyan/30 bg-cyan/8 text-cyan">
          <Zap className="h-3.5 w-3.5" />
        </div>
        <span className="font-mono text-sm font-bold uppercase tracking-widest">
          <span className="text-gradient-cyan">HERMES</span>
          <span className="text-foreground/50">AI</span>
        </span>
      </Link>

      {/* Nav */}
      <nav className="hidden items-center gap-6 md:flex">
        {[
          { href: "#features",    label: "MODULES"  },
          { href: "#how-it-works", label: "PROTOCOL" },
          { href: "#",             label: "DOCS"     },
        ].map(({ href, label }) => (
          <Link
            key={label}
            href={href}
            className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground transition-colors hover:text-cyan"
          >
            {label}
          </Link>
        ))}
      </nav>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* Status indicator */}
        <div className="hidden items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground/60 md:flex">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-success/70" />
          SYS:ONLINE
        </div>

        {/* Wallet button */}
        <ConnectButton.Custom>
          {({ account, chain, openAccountModal, openConnectModal, mounted }) => {
            const connected = mounted && account && chain;
            return (
              <div
                aria-hidden={!mounted}
                style={!mounted ? { opacity: 0, pointerEvents: "none", userSelect: "none" } : undefined}
              >
                {!connected ? (
                  <button
                    onClick={openConnectModal}
                    className="border border-cyan/40 bg-transparent px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-widest text-cyan transition-all hover:border-cyan hover:bg-cyan/8"
                  >
                    CONNECT_WALLET
                  </button>
                ) : (
                  <button
                    onClick={openAccountModal}
                    className="flex items-center gap-2 border border-cyan/20 bg-cyan/[0.03] px-3 py-1.5 font-mono text-[10px] transition-all hover:border-cyan/40 hover:bg-cyan/[0.06]"
                  >
                    <span className="text-cyan/80">{account.displayName}</span>
                    <span className="border border-cyan/20 px-1.5 py-0.5 font-mono text-[9px] uppercase text-cyan/50">
                      {chain.name}
                    </span>
                  </button>
                )}
              </div>
            );
          }}
        </ConnectButton.Custom>
      </div>

    </header>
  );
}
