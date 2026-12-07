import { cn } from "@/lib/utils.ts";

type StatTileProps = {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  tone?: "default" | "up" | "down" | "signal";
};

const TONE: Record<NonNullable<StatTileProps["tone"]>, string> = {
  default: "text-foreground",
  up: "text-emerald-400",
  down: "text-red-400",
  signal: "text-primary",
};

export default function StatTile({ label, value, hint, tone = "default" }: StatTileProps) {
  return (
    <div className="min-w-0 rounded-md border bg-card/80 px-4 py-3">
      <p className="truncate font-mono text-[10px] tracking-[0.16em] text-muted-foreground uppercase">
        {label}
      </p>
      <p className={cn("pt-1.5 font-mono text-xl font-semibold tabular-nums", TONE[tone])}>
        {value}
      </p>
      {hint && <p className="truncate pt-0.5 text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
