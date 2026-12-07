import { CircleAlert, CircleCheck } from "lucide-react";
import type { Token } from "@/lib/intel/types.ts";

type Check = { label: string; pass: boolean; detail: string };

function buildChecks(t: Token): Check[] {
  return [
    { label: "Mint authority", pass: t.mintAuthorityRevoked, detail: t.mintAuthorityRevoked ? "Revoked" : "Active: supply can be inflated" },
    { label: "Freeze authority", pass: t.freezeAuthorityRevoked, detail: t.freezeAuthorityRevoked ? "Revoked" : "Active: holders can be frozen" },
    { label: "LP burned", pass: t.lpBurnedPct >= 80, detail: `${t.lpBurnedPct}% of LP tokens burned` },
    { label: "Holder concentration", pass: t.top10HolderPct < 30, detail: `Top 10 hold ${t.top10HolderPct.toFixed(1)}%` },
    { label: "Liquidity depth", pass: t.liquidityUsd > 50_000, detail: `$${Math.round(t.liquidityUsd).toLocaleString("en-US")} in pool` },
    { label: "Launch pattern", pass: !t.flags.includes("bundled_launch") && !t.flags.includes("sniper_heavy"), detail: t.flags.includes("bundled_launch") ? "Bundled first-block buys" : t.flags.includes("sniper_heavy") ? "Sniper heavy" : "No bundling detected" },
  ];
}

export default function IntegrityChecklist({ token }: { token: Token }) {
  const checks = buildChecks(token);
  return (
    <ul className="divide-y">
      {checks.map((c) => (
        <li key={c.label} className="flex items-start gap-3 py-2.5 first:pt-0 last:pb-0">
          {c.pass ? (
            <CircleCheck className="mt-0.5 size-4 shrink-0 text-emerald-400" />
          ) : (
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-red-400" />
          )}
          <div className="min-w-0">
            <p className="text-sm font-medium">{c.label}</p>
            <p className="font-mono text-[11px] text-muted-foreground">{c.detail}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
