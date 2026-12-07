import { Badge } from "@/components/ui/badge.tsx";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table.tsx";
import ChangeText from "@/components/terminal/change-text.tsx";
import RiskBadge from "@/components/terminal/risk-badge.tsx";
import ScoreMeter from "@/components/terminal/score-meter.tsx";
import Sparkline from "@/components/terminal/sparkline.tsx";
import TokenCell from "@/components/terminal/token-cell.tsx";
import { formatAge, formatCount, formatPrice, formatUsd } from "@/lib/intel/format.ts";
import type { Token } from "@/lib/intel/types.ts";

type TokenTableProps = {
  tokens: Token[];
  /** Compact mode hides secondary columns for dashboard previews. */
  compact?: boolean;
};

export default function TokenTable({ tokens, compact = false }: TokenTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="font-mono text-[10px] tracking-wider uppercase hover:bg-transparent">
          <TableHead className="text-muted-foreground">Token</TableHead>
          <TableHead className="text-muted-foreground">Hawk</TableHead>
          <TableHead className="text-right text-muted-foreground">Price</TableHead>
          <TableHead className="text-right text-muted-foreground">1h</TableHead>
          <TableHead className="text-right text-muted-foreground">24h</TableHead>
          {!compact && <TableHead className="text-muted-foreground">Trend</TableHead>}
          <TableHead className="text-right text-muted-foreground">Mcap</TableHead>
          {!compact && <TableHead className="text-right text-muted-foreground">Liq</TableHead>}
          {!compact && <TableHead className="text-right text-muted-foreground">Vol 24h</TableHead>}
          {!compact && <TableHead className="text-right text-muted-foreground">Holders</TableHead>}
          <TableHead className="text-right text-muted-foreground">Age</TableHead>
          <TableHead className="text-muted-foreground">Risk</TableHead>
          {!compact && <TableHead className="text-muted-foreground">Source</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {tokens.map((t) => (
          <TableRow key={t.mint} className="font-mono text-xs">
            <TableCell className="min-w-40"><TokenCell token={t} /></TableCell>
            <TableCell><ScoreMeter score={t.hawkScore} /></TableCell>
            <TableCell className="text-right tabular-nums">{formatPrice(t.priceUsd)}</TableCell>
            <TableCell className="text-right"><ChangeText value={t.change1hPct} /></TableCell>
            <TableCell className="text-right"><ChangeText value={t.change24hPct} /></TableCell>
            {!compact && <TableCell><Sparkline data={t.sparkline} width={80} height={22} /></TableCell>}
            <TableCell className="text-right tabular-nums">{formatUsd(t.marketCapUsd)}</TableCell>
            {!compact && <TableCell className="text-right tabular-nums">{formatUsd(t.liquidityUsd)}</TableCell>}
            {!compact && <TableCell className="text-right tabular-nums">{formatUsd(t.volume24hUsd)}</TableCell>}
            {!compact && <TableCell className="text-right tabular-nums">{formatCount(t.holders)}</TableCell>}
            <TableCell className="text-right tabular-nums text-muted-foreground">{formatAge(t.ageMinutes)}</TableCell>
            <TableCell><RiskBadge risk={t.risk} /></TableCell>
            {!compact && (
              <TableCell>
                <Badge variant="secondary" className="rounded-sm font-mono text-[10px]">{t.launchpad}</Badge>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
