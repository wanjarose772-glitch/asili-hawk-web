import SeriesChart from "@/components/terminal/series-chart.tsx";
import type { Strategy, StrategyStatus } from "@/lib/intel/types.ts";
import { cn } from "@/lib/utils.ts";

const STATUS: Record<StrategyStatus, string> = {
  active: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
  paused: "text-amber-300 border-amber-500/30 bg-amber-500/10",
  research: "text-sky-300 border-sky-500/30 bg-sky-500/10",
};

export default function StrategyCard({ strategy }: { strategy: Strategy }) {
  const research = strategy.status === "research";
  const metrics = [
    { label: "Signals 30d", value: strategy.signals30d.toString() },
    { label: "Win rate", value: `${strategy.winRatePct.toFixed(1)}%` },
    { label: "Avg return", value: `${strategy.avgReturnPct.toFixed(1)}%` },
    { label: "Max DD", value: `-${strategy.maxDrawdownPct.toFixed(1)}%` },
    { label: "Sharpe", value: strategy.sharpe.toFixed(2) },
  ];
  return (
    <article className="flex flex-col rounded-md border bg-card/80">
      <header className="flex items-start justify-between gap-3 border-b px-4 py-3">
        <div className="min-w-0">
          <p className="font-mono text-[11px] text-primary">{strategy.code}</p>
          <h3 className="truncate font-display text-base font-semibold">{strategy.name}</h3>
        </div>
        <span className={cn("rounded-sm border px-1.5 py-0.5 font-mono text-[10px] uppercase", STATUS[strategy.status])}>
          {strategy.status}
        </span>
      </header>
      <div className="flex-1 space-y-4 p-4">
        <p className="text-sm text-muted-foreground">{strategy.description}</p>
        {research ? (
          <div className="rounded-sm border border-dashed p-4 text-center text-xs text-muted-foreground">
            In research. No performance recorded yet.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-5 gap-2">
              {metrics.map((m) => (
                <div key={m.label} className="min-w-0">
                  <p className="truncate font-mono text-[9px] tracking-wider text-muted-foreground uppercase">{m.label}</p>
                  <p className="font-mono text-sm font-semibold tabular-nums">{m.value}</p>
                </div>
              ))}
            </div>
            <SeriesChart
              data={strategy.equityCurve}
              xLabel={(i) => `D${i + 1}`}
              format={(v) => `${v.toFixed(0)}%`}
              className="aspect-auto h-36 w-full overflow-hidden"
              color={strategy.equityCurve[strategy.equityCurve.length - 1] >= 0 ? "var(--chart-2)" : "var(--chart-4)"}
            />
          </>
        )}
        <div className="flex flex-wrap gap-1.5">
          {strategy.inputs.map((input) => (
            <span key={input} className="rounded-sm bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">{input}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
