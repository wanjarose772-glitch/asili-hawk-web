import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table.tsx";
import { formatAge, formatCount, formatUsd, shortAddress } from "@/lib/intel/format.ts";
import type { Token, Wallet, WalletCategory } from "@/lib/intel/types.ts";
import { cn } from "@/lib/utils.ts";

const CATEGORY: Record<WalletCategory, { label: string; className: string }> = {
  smart_money: { label: "Smart money", className: "text-primary border-primary/30 bg-primary/10" },
  insider: { label: "Insider", className: "text-red-300 border-red-500/30 bg-red-500/10" },
  sniper: { label: "Sniper", className: "text-amber-300 border-amber-500/30 bg-amber-500/10" },
  fresh_wallet: { label: "Fresh wallet", className: "text-sky-300 border-sky-500/30 bg-sky-500/10" },
  developer: { label: "Developer", className: "text-fuchsia-300 border-fuchsia-500/30 bg-fuchsia-500/10" },
  market_maker: { label: "Market maker", className: "text-muted-foreground border-border bg-secondary" },
};

export default function WalletTable({ wallets, tokens }: { wallets: Wallet[]; tokens: Map<string, Token> }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="font-mono text-[10px] tracking-wider uppercase hover:bg-transparent">
          <TableHead className="text-muted-foreground">Wallet</TableHead>
          <TableHead className="text-muted-foreground">Class</TableHead>
          <TableHead className="text-right text-muted-foreground">Win rate</TableHead>
          <TableHead className="text-right text-muted-foreground">PnL 30d</TableHead>
          <TableHead className="text-right text-muted-foreground">Trades</TableHead>
          <TableHead className="text-right text-muted-foreground">Avg hold</TableHead>
          <TableHead className="text-right text-muted-foreground">Linked</TableHead>
          <TableHead className="text-muted-foreground">Holdings</TableHead>
          <TableHead className="text-right text-muted-foreground">Last seen</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {wallets.map((w) => (
          <TableRow key={w.address} className="font-mono text-xs">
            <TableCell>
              <p className="font-sans text-sm font-medium">{w.label}</p>
              <p className="text-[11px] text-muted-foreground">{shortAddress(w.address)}</p>
            </TableCell>
            <TableCell>
              <span className={cn("rounded-sm border px-1.5 py-0.5 text-[10px] uppercase", CATEGORY[w.category].className)}>
                {CATEGORY[w.category].label}
              </span>
            </TableCell>
            <TableCell className="text-right tabular-nums">{w.winRatePct}%</TableCell>
            <TableCell className={cn("text-right tabular-nums", w.pnl30dUsd >= 0 ? "text-emerald-400" : "text-red-400")}>
              {formatUsd(w.pnl30dUsd)}
            </TableCell>
            <TableCell className="text-right tabular-nums">{formatCount(w.trades30d)}</TableCell>
            <TableCell className="text-right tabular-nums">{formatAge(w.avgHoldMinutes)}</TableCell>
            <TableCell className="text-right tabular-nums">{w.linkedWallets}</TableCell>
            <TableCell className="text-[11px] text-muted-foreground">
              {w.holdings.map((m) => tokens.get(m)?.symbol).filter(Boolean).join(", ")}
            </TableCell>
            <TableCell className="text-right text-muted-foreground">{formatAge(w.lastActiveMinutes)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
