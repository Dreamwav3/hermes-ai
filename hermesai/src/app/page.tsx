import Header from "@/components/layout/Header";
import TerminalCard from "@/components/ui/terminal-card";
import { ArrowRight, Bot, GitBranch, Activity } from "lucide-react";

/* ── Section divider ───────────────────────────────────────── */
function Divider({ label }: { label: string }) {
  return (
    <div className="section-divider my-20 uppercase">
      {label}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────── */

const features: {
  icon: React.ElementType;
  file: string;
  title: string;
  description: string;
}[] = [
  {
    icon: GitBranch,
    file: "strategy_engine.sol",
    title: "Strategy Engine",
    description:
      "Define your ritual. Set risk thresholds, target assets, rebalance triggers. The agent reads your intent and executes without deviation.",
  },
  {
    icon: Bot,
    file: "market_oracle.ts",
    title: "Market Oracle",
    description:
      "Routes across Uniswap, Curve, Balancer, Aave — wherever liquidity breathes. Always optimal. Always moving. Never sleeping.",
  },
  {
    icon: Activity,
    file: "signal_feed.log",
    title: "Signal Feed",
    description:
      "Every action logged. Every position exposed. The agent operates in the open — nothing hidden, nothing lost, every block accounted for.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background grid-bg">
      <Header />

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pt-16">

        {/* Glow blobs */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan/4 blur-[140px]" />
          <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple/4 blur-[100px]" />
        </div>

        {/* Terminal prompt */}
        <div className="mb-8 w-full max-w-3xl">
          <p className="font-mono text-[11px] tracking-widest text-cyan/40">
            <span className="text-cyan/60">$</span> hermesai --init --mode=autonomous --network=mainnet
          </p>
          <p className="mt-1 font-mono text-[11px] tracking-widest text-cyan/30">
            &gt; LOADING PROTOCOL... &nbsp;
            <span className="text-success/60">READY</span>
          </p>
        </div>

        {/* Headline */}
        <div className="w-full max-w-3xl">
          <h1 className="text-left text-5xl font-black leading-none tracking-tighter text-foreground md:text-7xl lg:text-8xl">
            THE ORACLE<br />
            <span className="text-gradient-cyan">TRADES</span><br />
            WHILE YOU SLEEP.
          </h1>
        </div>

        {/* Subtext */}
        <p className="mt-8 w-full max-w-3xl text-left font-mono text-sm leading-relaxed text-muted-foreground">
          Deploy an autonomous agent across DeFi markets.<br />
          Configure once. Compound forever.<br />
          <span className="text-cyan/60">Hermes never rests.</span>
        </p>

        {/* CTA row */}
        <div className="mt-10 flex w-full max-w-3xl flex-wrap items-center gap-3">
          <button className="bracket-box inline-flex items-center gap-2 border border-cyan bg-cyan px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-background transition-all hover:bg-cyan/90">
            &gt; INITIALIZE AGENT
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button className="inline-flex items-center gap-2 border border-cyan/30 px-6 py-3 font-mono text-xs font-bold uppercase tracking-widest text-cyan/60 transition-colors hover:border-cyan/60 hover:text-cyan/90">
            [ VIEW LOGS ]
          </button>
        </div>

        {/* System status bar */}
        <div className="mt-16 w-full max-w-3xl border border-cyan/15 bg-background/60 px-5 py-3">
          <div className="grid grid-cols-2 gap-4 font-mono text-[10px] uppercase tracking-widest md:grid-cols-4">
            {[
              { k: "TVL", v: "$0.00" },
              { k: "ACTIVE_AGENTS", v: "0" },
              { k: "STRATEGIES", v: "0" },
              { k: "STATUS", v: "BETA" },
            ].map(({ k, v }) => (
              <div key={k}>
                <span className="text-muted-foreground">{k}: </span>
                <span className="text-cyan/80">{v}</span>
              </div>
            ))}
          </div>
        </div>

      </section>

      <div className="px-6">
        <div className="mx-auto max-w-5xl">

          <Divider label="// SECTION: CAPABILITIES" />

          {/* ── Features ───────────────────────────────────── */}
          <section id="features">
            <div className="mb-10">
              <p className="font-mono text-[10px] uppercase tracking-widest text-cyan/40">
                HERMESAI_MODULES — v0.1.0
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
                EVERYTHING YOUR<br />AGENT NEEDS.
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {features.map(({ icon: Icon, file, title, description }) => (
                <TerminalCard key={title} label={file}>
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center border border-cyan/20 bg-cyan/5 text-cyan">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground/90">
                      {title}
                    </span>
                  </div>
                  <p className="font-mono text-xs leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </TerminalCard>
              ))}
            </div>
          </section>

          <Divider label="// SECTION: PROTOCOL" />

          {/* ── How it works ─────────────────────────────── */}
          <section id="how-it-works" className="pb-24">
            <div className="mb-10">
              <p className="font-mono text-[10px] uppercase tracking-widest text-cyan/40">
                DEPLOY_SEQUENCE — THREE STEPS
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight md:text-4xl">
                SPEAK ONCE.<br />LET HERMES RUN.
              </h2>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {[
                {
                  step: "01",
                  cmd: "wallet.connect()",
                  title: "AUTHORIZE",
                  desc: "Link your wallet. Grant execution rights. Your keys never leave your custody — Hermes only holds the mandate.",
                },
                {
                  step: "02",
                  cmd: "strategy.configure()",
                  title: "CONFIGURE",
                  desc: "Define parameters in the visual editor. Asset targets, risk limits, protocol selection. Write your ritual.",
                },
                {
                  step: "03",
                  cmd: "agent.deploy()",
                  title: "DEPLOY",
                  desc: "Initialize the agent. Watch the feed. Revoke the mandate at any block, with a single signature.",
                },
              ].map(({ step, cmd, title, desc }) => (
                <div key={step} className="bracket-box border border-cyan/20 bg-card p-5">
                  <p className="font-mono text-4xl font-black text-cyan/10">{step}</p>
                  <p className="mt-2 font-mono text-[10px] text-cyan/50">&gt; {cmd}</p>
                  <h3 className="mt-3 font-mono text-sm font-bold uppercase tracking-widest text-foreground">
                    {title}
                  </h3>
                  <p className="mt-2 font-mono text-xs leading-relaxed text-muted-foreground">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>

      {/* ── Footer ───────────────────────────────────────── */}
      <footer className="border-t border-cyan/15 px-6 py-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest">
              <span className="text-gradient-cyan">HERMES</span>
              <span className="text-foreground/60">AI</span>
            </p>
            <p className="mt-1 font-mono text-[10px] text-muted-foreground/60">
              NON-CUSTODIAL · AUTONOMOUS · OPEN
            </p>
          </div>
          <div className="flex gap-6 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            <a href="#" className="transition-colors hover:text-cyan">TERMS</a>
            <a href="#" className="transition-colors hover:text-cyan">PRIVACY</a>
            <a href="#" className="transition-colors hover:text-cyan">DOCS</a>
            <a href="#" className="transition-colors hover:text-cyan">GITHUB</a>
          </div>
          <p className="font-mono text-[10px] text-muted-foreground/40">
            © {new Date().getFullYear()} HERMESAI. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}
