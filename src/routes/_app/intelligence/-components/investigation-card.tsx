import { Link } from "@tanstack/react-router";
import { FileSearch } from "lucide-react";
import RiskBadge from "@/components/terminal/risk-badge.tsx";
import { formatAge, shortAddress } from "@/lib/intel/format.ts";
import type { Investigation, InvestigationStatus, Token } from "@/lib/intel/types.ts";
import { cn } from "@/lib/utils.ts";

const STATUS: Record<InvestigationStatus, string> = {
  open: "text-red-300",
  monitoring: "text-amber-300",
  closed: "text-muted-foreground",
};

export default function InvestigationCard({ investigation, token }: { investigation: Investigation; token?: Token }) {
  return (
    <article className="space-y-3 rounded-md border bg-card/80 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] text-primary">{investigation.id}</span>
        <RiskBadge risk={investigation.severity} />
        <span className={cn("font-mono text-[10px] tracking-wider uppercase", STATUS[investigation.status])}>
          ● {investigation.status}
        </span>
        <span className="ml-auto font-mono text-[10px] text-muted-foreground">
          opened {formatAge(investigation.openedMinutesAgo)} ago
        </span>
      </div>
      <h3 className="flex items-center gap-2 text-sm font-semibold">
        <FileSearch className="size-4 shrink-0 text-muted-foreground" />
        {investigation.title}
      </h3>
      <p className="text-sm text-muted-foreground">{investigation.summary}</p>
      <ul className="space-y-1 border-l-2 border-primary/30 pl-3">
        {investigation.findings.map((f) => (
          <li key={f} className="text-xs">{f}</li>
        ))}
      </ul>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 font-mono text-[11px] text-muted-foreground">
        <span>Wallets: {investigation.walletsInvolved.map(shortAddress).join(", ")}</span>
        {token && (
          <Link
            to="/intelligence/token/$mint"
            params={{ mint: token.mint }}
            className="cursor-pointer text-primary hover:underline"
          >
            {token.symbol} dossier →
          </Link>
        )}
      </div>
    </article>
  );
}
