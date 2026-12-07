import { Link } from "@tanstack/react-router";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import ChangeText from "@/components/terminal/change-text.tsx";
import RiskBadge from "@/components/terminal/risk-badge.tsx";
import ScoreMeter from "@/components/terminal/score-meter.tsx";
import { FLAG_LABEL, formatAge, formatCount, formatUsd } from "@/lib/intel/format.ts";
import type { Token } from "@/lib/intel/types.ts";

/** Single row in the new-launch feed, with the integrity checks that matter first. */
export default function LaunchFeedItem({ token }: { token: Token }) {
  const clean = token.mintAuthorityRevoked && token.lpBurnedPct >= 80;
  return (
    <Link
      to="/intelligence/token/$mint"
      params={{ mint: token.mint }}
      className="block cursor-pointer space-y-2 border-b px-4 py-3 transition-colors last:border-0 hover:bg-muted/40"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="rounded-sm bg-primary/15 px-1.5 py-0.5 font-mono text-[10px] text-primary">
            {formatAge(token.ageMinutes)} AGO
          </span>
          <span className="truncate font-mono text-sm font-semibold">{token.symbol}</span>
          <span className="hidden truncate text-xs text-muted-foreground sm:inline">{token.launchpad}</span>
        </div>
        <RiskBadge risk={token.risk} />
      </div>
      <div className="flex items-center justify-between gap-3 font-mono text-[11px] text-muted-foreground">
        <span>MC {formatUsd(token.marketCapUsd)}</span>
        <span>B/S {formatCount(token.buys1h)}/{formatCount(token.sells1h)}</span>
        <ChangeText value={token.change1hPct} />
        <ScoreMeter score={token.hawkScore} className="hidden sm:flex" />
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {clean ? (
          <span className="flex items-center gap-1 text-[11px] text-emerald-400">
            <ShieldCheck className="size-3" /> Authorities revoked · LP {token.lpBurnedPct}% burned
          </span>
        ) : (
          token.flags.slice(0, 3).map((f) => (
            <span key={f} className="flex items-center gap-1 rounded-sm bg-red-500/10 px-1.5 py-0.5 text-[10px] text-red-300">
              <ShieldAlert className="size-3" /> {FLAG_LABEL[f]}
            </span>
          ))
        )}
      </div>
    </Link>
  );
}
