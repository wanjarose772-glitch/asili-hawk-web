import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import StatTile from "@/components/terminal/stat-tile.tsx";
import WorkspaceHeader from "@/components/terminal/workspace-header.tsx";
import { intelQueries } from "@/lib/intel/queries.ts";
import StrategyCard from "./-components/strategy-card.tsx";

export const Route = createFileRoute("/_app/strategies/")({
  head: () => ({ meta: [{ title: "HAWK STRATEGIES · ASILI HAWK" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(intelQueries.strategies()),
  component: StrategiesPage,
});

function StrategiesPage() {
  const { data: strategies } = useSuspenseQuery(intelQueries.strategies());
  const live = strategies.filter((s) => s.status !== "research" && s.signals30d > 0);
  const totalSignals = live.reduce((s, x) => s + x.signals30d, 0);
  const weightedWin = live.reduce((s, x) => s + x.winRatePct * x.signals30d, 0) / Math.max(totalSignals, 1);
  const best = live.slice().sort((a, b) => b.sharpe - a.sharpe)[0];

  return (
    <>
      <WorkspaceHeader
        code="STR-04 · HAWK STRATEGIES"
        title="Independent analytical strategies"
        description="Each strategy scores tokens on its own inputs. PRIME requires agreement across strategies, so no single model can promote a token alone. Performance shown is simulated demo history."
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Strategies" value={strategies.length} hint={`${strategies.filter((s) => s.status === "active").length} active`} />
        <StatTile label="Signals 30d" value={totalSignals} tone="signal" />
        <StatTile label="Weighted win rate" value={`${weightedWin.toFixed(1)}%`} tone="up" />
        <StatTile label="Best Sharpe" value={best ? best.sharpe.toFixed(2) : "–"} hint={best?.name} />
      </div>
      <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
        {strategies.map((s) => (
          <StrategyCard key={s.id} strategy={s} />
        ))}
      </div>
    </>
  );
}
