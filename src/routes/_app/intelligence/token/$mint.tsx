import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import ChangeText from "@/components/terminal/change-text.tsx";
import Panel from "@/components/terminal/panel.tsx";
import RiskBadge from "@/components/terminal/risk-badge.tsx";
import ScoreMeter from "@/components/terminal/score-meter.tsx";
import SeriesChart from "@/components/terminal/series-chart.tsx";
import StatTile from "@/components/terminal/stat-tile.tsx";
import WorkspaceHeader from "@/components/terminal/workspace-header.tsx";
import { FLAG_LABEL, formatAge, formatCount, formatPrice, formatUsd, shortAddress } from "@/lib/intel/format.ts";
import { intelQueries } from "@/lib/intel/queries.ts";
import IntegrityChecklist from "../-components/integrity-checklist.tsx";

export const Route = createFileRoute("/_app/intelligence/token/$mint")({
  loader: async ({ context, params }) => {
    const token = await context.queryClient.ensureQueryData(intelQueries.token(params.mint));
    if (!token) throw notFound();
    await context.queryClient.ensureQueryData(intelQueries.wallets());
    return { title: `${token.symbol} dossier · ASILI HAWK` };
  },
  head: ({ loaderData }) => ({ meta: [{ title: loaderData?.title ?? "Token not found" }] }),
  component: TokenDossier,
});

function TokenDossier() {
  const { mint } = Route.useParams();
  const { data: token } = useSuspenseQuery(intelQueries.token(mint));
  const { data: wallets } = useSuspenseQuery(intelQueries.wallets());
  if (!token) throw notFound();

  const holders = wallets.filter((w) => w.holdings.includes(token.mint));
  const pricePath = token.sparkline.map((v) => (v / token.sparkline[token.sparkline.length - 1]) * token.priceUsd);
  const buyRatio = token.buys1h / Math.max(token.buys1h + token.sells1h, 1);

  return (
    <>
      <Button size="sm" variant="ghost" className="-ml-2 w-fit" nativeButton={false} render={<Link to="/intelligence" />}>
        <ArrowLeft /> Intelligence
      </Button>
      <WorkspaceHeader
        code={`INT-03 · DOSSIER · ${shortAddress(token.mint)}`}
        title={`${token.symbol} · ${token.name}`}
        description={`${token.narrative} token launched on ${token.launchpad} ${formatAge(token.ageMinutes)} ago (demo timeline).`}
        actions={<div className="flex items-center gap-3"><RiskBadge risk={token.risk} /><ScoreMeter score={token.hawkScore} /></div>}
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <StatTile label="Price" value={formatPrice(token.priceUsd)} />
        <StatTile label="24h" value={<ChangeText value={token.change24hPct} />} />
        <StatTile label="Market cap" value={formatUsd(token.marketCapUsd)} />
        <StatTile label="Liquidity" value={formatUsd(token.liquidityUsd)} />
        <StatTile label="Holders" value={formatCount(token.holders)} />
        <StatTile label="Buy pressure 1h" value={`${Math.round(buyRatio * 100)}%`} tone={buyRatio >= 0.5 ? "up" : "down"} />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <Panel title="Price path (demo series)" code="PX">
          <SeriesChart data={pricePath} xLabel={(i) => `T-${pricePath.length - 1 - i}`} format={formatPrice} className="aspect-auto h-72 w-full" />
        </Panel>
        <Panel title="Launch integrity" code="CHK">
          <IntegrityChecklist token={token} />
        </Panel>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Risk flags" code="RSK">
          {token.flags.length === 0 ? (
            <p className="text-sm text-muted-foreground">No risk flags raised by current demo heuristics.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {token.flags.map((f) => (
                <span key={f} className="rounded-sm border border-red-500/30 bg-red-500/10 px-2 py-1 font-mono text-[11px] text-red-300">{FLAG_LABEL[f]}</span>
              ))}
            </div>
          )}
          <dl className="grid grid-cols-2 gap-3 pt-4 font-mono text-xs">
            <div><dt className="text-muted-foreground">Developer wallet</dt><dd>{shortAddress(token.devWallet)}</dd></div>
            <div><dt className="text-muted-foreground">Top 10 holders</dt><dd>{token.top10HolderPct.toFixed(1)}%</dd></div>
            <div><dt className="text-muted-foreground">Buys / sells 1h</dt><dd>{token.buys1h} / {token.sells1h}</dd></div>
            <div><dt className="text-muted-foreground">Volume 24h</dt><dd>{formatUsd(token.volume24hUsd)}</dd></div>
          </dl>
        </Panel>
        <Panel title="Tracked wallets holding" code="WLT">
          {holders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No profiled wallets hold this token in the demo set.</p>
          ) : (
            <ul className="divide-y">
              {holders.map((w) => (
                <li key={w.address} className="flex items-center justify-between gap-3 py-2 first:pt-0">
                  <div className="min-w-0">
                    <p className="truncate text-sm">{w.label}</p>
                    <p className="font-mono text-[11px] text-muted-foreground">{shortAddress(w.address)} · {w.category.replace("_", " ")}</p>
                  </div>
                  <span className="font-mono text-xs">{w.winRatePct}% win</span>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}
