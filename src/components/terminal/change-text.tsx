import { formatPct } from "@/lib/intel/format.ts";
import { cn } from "@/lib/utils.ts";

export default function ChangeText({
  value,
  digits = 1,
  className,
}: {
  value: number;
  digits?: number;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "font-mono tabular-nums",
        value >= 0 ? "text-emerald-400" : "text-red-400",
        className,
      )}
    >
      {formatPct(value, digits)}
    </span>
  );
}
