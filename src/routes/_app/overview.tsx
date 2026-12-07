import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Panel from "@/components/terminal/panel.tsx";
import RiskBadge from "@/components/terminal/risk-badge.tsx";
import StatTile from "@/components/terminal/stat-tile.tsx";
import TokenTable from "@/components/terminal/token-table.tsx";
import WorkspaceHeader from "@/components/terminal/workspace-header.tsx";
import { useTokenMap } from "@/hooks/use-intel-maps.ts";
import { summarizePredictions } from "@/lib/intel/analytics.ts";
import { formatAge } from "@/lib/intel/format.ts";
import { intelQueries } from "@/lib/intel/queries.ts";
import { site } from "@/lib/site.ts";

export const Route = createFileRoute("/_app/overview")({
  head: () => ({ meta: [{ title: "Overview · ASILI HAWK" }] }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(intelQueries.tokens()),
      context.queryClient.ensureQueryData(intelQueries.prime()),
      context.queryClient.ensureQueryData(intelQueries.investigations()),
      context.queryClient.ensureQueryData(intelQueries.predictions()),
      context.queryClient.ensureQueryData(intelQueries.strategies()),
    ]),
  component: OverviewPage,
});

function OverviewPage() {
  const { data: tokens } = useSuspenseQuery(intelQueries.tokens());
  const { data: prime } = useSuspenseQuery(intelQueries.prime());
  const { data: investigations } = useSuspenseQuery(intelQueries.investigations());
  const { data: predictions } = useSuspenseQuery(intelQueries.predictions());
  const { data: strategies } = useSuspenseQuery(intelQueries.strategies());
  const tokenMap = useTokenMap();

  const stats = summarizePredictions(predictions);
  const top = tokens.slice().sort((a, b) => b.hawkScore - a.hawkScore).slice(0, 6);
  const openCases = investigations.filter((i) => i.status !== "closed");

  return (
    <>
      <WorkspaceHeader
        code="HWK-00 · OVERVIEW"
        title="Terminal overview"
        description="A summary across all six workspaces. Every figure comes from the static demo dataset until live data services are connected."
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
        <StatTile label="Tokens on radar" value={tokens.length} />
        <StatTile label="Prime signals" value={prime.length} tone="signal" />
        <StatTile label="Open cases" value={openCases.length} tone="down" />
        <StatTile label="Active strategies" value={strategies.filter((s) => s.status === "active").length} />
        <StatTile label="Prediction hit rate" value={`${stats.hitRatePct.toFixed(0)}%`} tone="up" hint={`${stats.resolved} resolved`} />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {site.nav.slice(1).map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group flex cursor-pointer items-start gap-3 rounded-md border bg-card/80 p-4 transition-colors hover:border-primary/40 hover:bg-primary/5"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-sm border border-primary/25 bg-primary/10 text-primary">
              <item.icon className="size-4" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-muted-foreground">{item.code}</span>
                <ArrowUpRight className="size-3.5 text-muted-foreground group-hover:text-primary" />
              </span>
              <span className="block font-display text-sm font-semibold tracking-wide">{item.label}</span>
              <span className="block pt-0.5 text-xs text-muted-foreground">{item.description}</span>
            </span>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
        <Panel title="Top Hawk scores" code="RDR" bodyClassName="p-0">
          <TokenTable tokens={top} compact />
        </Panel>
        <Panel title="Active investigations" code="INT">
          <ul className="divide-y">
            {openCases.map((c) => (
              <li key={c.id} className="space-y-1 py-3 first:pt-0 last:pb-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-primary">{c.id}</span>
                  <RiskBadge risk={c.severity} />
                  <span className="ml-auto font-mono text-[10px] text-muted-foreground">{formatAge(c.openedMinutesAgo)}</span>
                </div>
                <p className="text-sm">{c.title}</p>
                <p className="font-mono text-[11px] text-muted-foreground">{tokenMap.get(c.tokenMint)?.symbol}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
