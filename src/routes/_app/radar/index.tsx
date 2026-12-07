import { useMemo, useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input.tsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.tsx";
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/empty.tsx";
import Panel from "@/components/terminal/panel.tsx";
import StatTile from "@/components/terminal/stat-tile.tsx";
import TokenTable from "@/components/terminal/token-table.tsx";
import WorkspaceHeader from "@/components/terminal/workspace-header.tsx";
import { formatUsd } from "@/lib/intel/format.ts";
import { intelQueries } from "@/lib/intel/queries.ts";
import type { RiskLevel, Token } from "@/lib/intel/types.ts";
import LaunchFeedItem from "./-components/launch-feed-item.tsx";

export const Route = createFileRoute("/_app/radar/")({
  head: () => ({ meta: [{ title: "HAWK RADAR · ASILI HAWK" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(intelQueries.tokens()),
  component: RadarPage,
});

type SortKey = "hawkScore" | "ageMinutes" | "volume24hUsd" | "change24hPct";

const SORT_ITEMS: Record<SortKey, string> = {
  hawkScore: "Hawk score",
  ageMinutes: "Newest",
  volume24hUsd: "Volume 24h",
  change24hPct: "24h change",
};

const RISK_ITEMS: Record<"all" | RiskLevel, string> = {
  all: "All risk",
  low: "Low",
  moderate: "Moderate",
  elevated: "Elevated",
  critical: "Critical",
};

const NEW_LAUNCH_MINUTES = 120;

function sortTokens(tokens: Token[], key: SortKey): Token[] {
  return tokens.slice().sort((a, b) => (key === "ageMinutes" ? a[key] - b[key] : b[key] - a[key]));
}

function RadarPage() {
  const { data: tokens } = useSuspenseQuery(intelQueries.tokens());
  const [search, setSearch] = useState("");
  const [risk, setRisk] = useState<"all" | RiskLevel>("all");
  const [sort, setSort] = useState<SortKey>("hawkScore");

  const launches = useMemo(
    () => sortTokens(tokens.filter((t) => t.ageMinutes < NEW_LAUNCH_MINUTES), "ageMinutes"),
    [tokens],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sortTokens(
      tokens.filter(
        (t) =>
          (risk === "all" || t.risk === risk) &&
          (!q || t.symbol.toLowerCase().includes(q) || t.name.toLowerCase().includes(q) || t.narrative.toLowerCase().includes(q)),
      ),
      sort,
    );
  }, [tokens, search, risk, sort]);

  const flagged = tokens.filter((t) => t.risk === "critical" || t.risk === "elevated").length;
  const totalVolume = tokens.reduce((sum, t) => sum + t.volume24hUsd, 0);

  return (
    <>
      <WorkspaceHeader
        code="RDR-01 · HAWK RADAR"
        title="Token discovery and launch monitoring"
        description="Scans new launches and active tokens, scoring each on integrity, flow and momentum. Figures below are a static demo snapshot, not a live feed."
      />

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Tokens tracked" value={tokens.length} hint="Demo universe" />
        <StatTile label={`Launches < ${NEW_LAUNCH_MINUTES / 60}h`} value={launches.length} tone="signal" hint="New-launch window" />
        <StatTile label="Risk flagged" value={flagged} tone="down" hint="Elevated or critical" />
        <StatTile label="Volume 24h" value={formatUsd(totalVolume)} hint="Across tracked tokens" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[360px_1fr]">
        <Panel title="New-launch feed" code="FEED" bodyClassName="p-0" className="xl:max-h-[720px]">
          <div className="max-h-[640px] overflow-y-auto">
            {launches.map((t) => (
              <LaunchFeedItem key={t.mint} token={t} />
            ))}
          </div>
        </Panel>

        <Panel
          title="Discovery scanner"
          code="SCAN"
          bodyClassName="p-0"
          actions={<span className="font-mono text-[10px] text-muted-foreground">{filtered.length} RESULTS</span>}
        >
          <div className="flex flex-col gap-2 border-b p-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search symbol, name or narrative"
                className="pl-8 font-mono text-xs"
              />
            </div>
            <Select items={RISK_ITEMS} value={risk} onValueChange={(v) => { if (v) setRisk(v); }}>
              <SelectTrigger className="w-full font-mono text-xs sm:w-36"><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.entries(RISK_ITEMS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select items={SORT_ITEMS} value={sort} onValueChange={(v) => { if (v) setSort(v); }}>
              <SelectTrigger className="w-full font-mono text-xs sm:w-40"><SelectValue /></SelectTrigger>
              <SelectContent>
                {Object.entries(SORT_ITEMS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>{label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {filtered.length === 0 ? (
            <Empty className="py-12">
              <EmptyHeader>
                <EmptyMedia variant="icon"><Search /></EmptyMedia>
                <EmptyTitle>No tokens match</EmptyTitle>
                <EmptyDescription>Try a different search or risk filter.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          ) : (
            <TokenTable tokens={filtered} />
          )}
        </Panel>
      </div>
    </>
  );
}
