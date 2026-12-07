import { RISK_LABEL } from "@/lib/intel/format.ts";
import type { RiskLevel } from "@/lib/intel/types.ts";
import { cn } from "@/lib/utils.ts";

const STYLE: Record<RiskLevel, string> = {
  low: "border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
  moderate: "border-sky-500/30 bg-sky-500/10 text-sky-300",
  elevated: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  critical: "border-red-500/40 bg-red-500/15 text-red-400",
};

export default function RiskBadge({ risk, className }: { risk: RiskLevel; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] tracking-wider uppercase",
        STYLE[risk],
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {RISK_LABEL[risk]}
    </span>
  );
}
