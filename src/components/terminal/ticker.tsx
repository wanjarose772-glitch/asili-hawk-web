import { useQuery } from "@tanstack/react-query";
import { formatPct } from "@/lib/intel/format.ts";
import { intelQueries } from "@/lib/intel/queries.ts";
import { cn } from "@/lib/utils.ts";

/** Compact strip of the top demo tokens by HAWK score. */
export default function SolPriceTicker() {
  const { data } = useQuery(intelQueries.tokens());
  const top = (data ?? []).slice().sort((a, b) => b.hawkScore - a.hawkScore).slice(0, 4);
  return (
    <div className="hidden items-center gap-4 lg:flex">
      {top.map((t) => (
        <span key={t.mint} className="font-mono text-[11px] tabular-nums">
          <span className="text-muted-foreground">{t.symbol}</span>{" "}
          <span className={cn(t.change24hPct >= 0 ? "text-emerald-400" : "text-red-400")}>
            {formatPct(t.change24hPct)}
          </span>
        </span>
      ))}
    </div>
  );
}
