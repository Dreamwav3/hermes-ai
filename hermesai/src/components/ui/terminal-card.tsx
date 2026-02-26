import { cn } from "@/lib/utils";

interface TerminalCardProps {
  label: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

export default function TerminalCard({
  label,
  children,
  className,
  action,
}: TerminalCardProps) {
  return (
    <div className={cn("bracket-box terminal flex flex-col", className)}>
      {/* Title bar */}
      <div className="flex items-center gap-2 border-b border-cyan/15 bg-cyan/5 px-4 py-2">
        <span className="font-mono text-[10px] tracking-widest text-cyan/50">//</span>
        <span className="font-mono text-[10px] uppercase tracking-widest text-cyan/70">
          {label}
        </span>
        <div className="ml-auto flex items-center gap-1">
          {action ?? (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-cyan/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-cyan/40" />
              <span className="h-1.5 w-1.5 rounded-full bg-cyan/70" />
            </>
          )}
        </div>
      </div>
      {/* Content */}
      <div className="flex-1 p-5">{children}</div>
    </div>
  );
}
