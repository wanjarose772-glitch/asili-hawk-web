import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import ChangeText from "@/components/terminal/change-text.tsx";
import RiskBadge from "@/components/terminal/risk-badge.tsx";
import Sparkline from "@/components/terminal/sparkline.tsx";
import { formatPrice, formatUsd } from "@/lib/intel/format.ts";
import type { PrimeOpportunity, Strategy, Token } from "@/lib/intel/types.ts";

type PrimeCardProps = {
  rank: number;
  opportunity: PrimeOpportunity;
  token: Token;
  strategies: Strategy[];
};

export default function PrimeCard({ rank, opportunity, token, strategies }: PrimeCardProps) {
  const confidencePct = Math.round(opportunity.confidence * 100);
  return (
    <article className="relative flex flex-col overflow-hidden rounded-md border bg-card/80">
      <div className="absolute inset-y-0 left-0 w-0.5 bg-primary" />
      <header className="flex items-start justify-between gap-3 border-b px-5 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="font-mono text-2xl font-bold text-primary/70">#{rank}</span>
          <div className="min-w-0">
            <h3 className="truncate font-mono text-lg font-semibold">{token.symbol}</h3>
            <p className="truncate text-xs text-muted-foreground">{token.name} · {token.narrative}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="font-mono text-[10px] tracking-wider text-muted-foreground">CONFIDENCE</p>
          <p className="font-mono text-2xl font-bold text-primary tabular-nums">{confidencePct}%</p>
        </div>
      </header>

      <div className="grid flex-1 gap-5 p-5 lg:grid-cols-[1fr_220px]">
        <div className="min-w-0 space-y-4">
          <p className="text-sm leading-relaxed">{opportunity.thesis}</p>
          <ul className="space-y-1.5">
            {opportunity.catalysts.map((c) => (
              <li key={c} className="flex items-start gap-2 text-xs text-muted-foreground">
                <Check className="mt-0.5 size-3 shrink-0 text-emerald-400" />
                {c}
              </li>
            ))}
          </ul>
          <div>
            <p className="pb-1.5 font-mono text-[10px] tracking-wider text-muted-foreground">
              STRATEGY AGREEMENT · {strategies.length}/6
            </p>
            <div className="flex flex-wrap gap-1.5">
              {strategies.map((s) => (
                <span key={s.id} className="rounded-sm border border-primary/25 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] text-primary">
                  {s.code} {s.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <dl className="space-y-2 rounded-sm border bg-background/50 p-3 font-mono text-xs">
          <div className="flex justify-between"><dt className="text-muted-foreground">Price</dt><dd>{formatPrice(token.priceUsd)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">24h</dt><dd><ChangeText value={token.change24hPct} /></dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Mcap</dt><dd>{formatUsd(token.marketCapUsd)}</dd></div>
          <div className="flex justify-between gap-2"><dt className="text-muted-foreground">Entry zone</dt><dd className="truncate">{formatPrice(opportunity.entryZoneUsd[0])}–{formatPrice(opportunity.entryZoneUsd[1])}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Invalidation</dt><dd className="text-red-400">{formatPrice(opportunity.invalidationUsd)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Target</dt><dd className="text-emerald-400">+{opportunity.targetPct}%</dd></div>
          <div className="flex justify-between"><dt className="text-muted-foreground">Risk</dt><dd><RiskBadge risk={token.risk} /></dd></div>
          <Sparkline data={token.sparkline} width={190} height={36} className="pt-1" />
        </dl>
      </div>

      <footer className="flex items-center justify-between border-t px-5 py-3">
        <p className="text-[11px] text-muted-foreground">Analytical view only. Not financial advice. No trade execution.</p>
        <Button size="sm" variant="ghost" nativeButton={false} render={<Link to="/intelligence/token/$mint" params={{ mint: token.mint }} />}>
          Dossier <ArrowUpRight />
        </Button>
      </footer>
    </article>
  );
}
