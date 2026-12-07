import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import StatTile from "@/components/terminal/stat-tile.tsx";
import WorkspaceHeader from "@/components/terminal/workspace-header.tsx";
import { useStrategyMap, useTokenMap } from "@/hooks/use-intel-maps.ts";
import { intelQueries } from "@/lib/intel/queries.ts";
import type { Strategy } from "@/lib/intel/types.ts";
import PrimeCard from "./-components/prime-card.tsx";

export const Route = createFileRoute("/_app/prime/")({
  head: () => ({ meta: [{ title: "HAWK PRIME · ASILI HAWK" }] }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(intelQueries.prime()),
      context.queryClient.ensureQueryData(intelQueries.tokens()),
      context.queryClient.ensureQueryData(intelQueries.strategies()),
    ]),
  component: PrimePage,
});

function PrimePage() {
  const { data: prime } = useSuspenseQuery(intelQueries.prime());
  const tokens = useTokenMap();
  const strategies = useStrategyMap();

  const avgConfidence = prime.reduce((s, p) => s + p.confidence, 0) / Math.max(prime.length, 1);
  const avgTarget = prime.reduce((s, p) => s + p.targetPct, 0) / Math.max(prime.length, 1);

  return (
    <>
      <WorkspaceHeader
        code="PRM-02 · HAWK PRIME"
        title="Highest-conviction opportunities"
        description="Only tokens independently flagged by two or more strategies, with clean launch integrity, reach PRIME. Each card states its thesis, entry zone and invalidation level."
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Prime signals" value={prime.length} tone="signal" hint="Current demo set" />
        <StatTile label="Avg confidence" value={`${Math.round(avgConfidence * 100)}%`} hint="Ensemble estimate" />
        <StatTile label="Avg target" value={`+${avgTarget.toFixed(0)}%`} tone="up" hint="Within signal horizon" />
        <StatTile label="Min agreement" value="2 / 6" hint="Strategies required" />
      </div>
      <div className="grid gap-5 2xl:grid-cols-2">
        {prime.map((p, i) => {
          const token = tokens.get(p.tokenMint);
          if (!token) return null;
          const agreeing = p.agreeingStrategies
            .map((id) => strategies.get(id))
            .filter((s): s is Strategy => s !== undefined);
          return <PrimeCard key={p.tokenMint} rank={i + 1} opportunity={p} token={token} strategies={agreeing} />;
        })}
      </div>
    </>
  );
}
