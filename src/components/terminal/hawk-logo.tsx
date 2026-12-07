import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site.ts";
import { cn } from "@/lib/utils.ts";

export default function HawkLogo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link to="/" className={cn("flex cursor-pointer items-center gap-2.5", className)}>
      <img src={site.logoUrl} alt="" className="size-8 rounded-sm border border-primary/30" />
      {!compact && (
        <span className="leading-none">
          <span className="block font-display text-sm font-bold tracking-[0.18em]">ASILI HAWK</span>
          <span className="block pt-1 font-mono text-[9px] tracking-[0.2em] text-muted-foreground">
            SOLANA INTEL TERMINAL
          </span>
        </span>
      )}
    </Link>
  );
}
