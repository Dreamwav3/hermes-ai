import TerminalCard from "@/components/ui/terminal-card";
import { type StatCardData } from "@/lib/dashboard-data";

function valueColor(trend: StatCardData["trend"]) {
  if (trend === "up") return "text-success";
  if (trend === "down") return "text-danger";
  return "text-foreground";
}

function TrendArrow({ trend }: { trend: StatCardData["trend"] }) {
  if (trend === "up")
    return <span className="text-success">↑</span>;
  if (trend === "down")
    return <span className="text-danger">↓</span>;
  return null;
}

export default function StatCards({ cards }: { cards: StatCardData[] }) {
  return (
    <>
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <TerminalCard key={card.id} label={card.id}>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="font-mono text-[10px] uppercase tracking-widest text-cyan/50">
                  {card.label}
                </p>
                <p className={`mt-2 font-mono text-2xl font-black leading-none ${valueColor(card.trend)}`}>
                  {card.value}
                </p>
                <p className="mt-2 font-mono text-[10px] text-muted-foreground">
                  <TrendArrow trend={card.trend} /> {card.delta}
                </p>
              </div>
              <div className="flex h-8 w-8 shrink-0 items-center justify-center border border-cyan/20 bg-cyan/5">
                <Icon className="h-4 w-4 text-cyan/40" />
              </div>
            </div>
          </TerminalCard>
        );
      })}
    </>
  );
}
