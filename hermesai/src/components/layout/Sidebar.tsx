"use client";

import { LayoutDashboard, Sliders, BarChart2, Settings, Zap } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard",  label: "Dashboard",  icon: LayoutDashboard },
  { href: "/strategies", label: "Strategies", icon: Sliders },
  { href: "/portfolio",  label: "Portfolio",  icon: BarChart2 },
  { href: "/settings",   label: "Settings",   icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-60 flex-col border-r border-border bg-sidebar">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2 border-b border-border px-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan/10">
          <Zap className="h-4 w-4 text-cyan" />
        </div>
        <span className="text-base font-semibold tracking-tight">
          <span className="text-gradient-cyan">Hermes</span>
          <span className="text-foreground/80">ai</span>
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1 p-3 pt-4">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                active
                  ? "bg-cyan/10 text-cyan glow-cyan-sm"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
              {active && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-cyan" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer badge */}
      <div className="p-4">
        <div className="glass rounded-lg p-3 text-center">
          <p className="text-xs text-muted-foreground">AI Agent</p>
          <p className="mt-0.5 text-xs font-medium text-cyan">Standby</p>
        </div>
      </div>
    </aside>
  );
}
