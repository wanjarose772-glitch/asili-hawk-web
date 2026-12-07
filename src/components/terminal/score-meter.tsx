import { cn } from "@/lib/utils.ts";

function scoreTone(score: number) {
  if (score >= 75) return { text: "text-primary", bar: "bg-primary" };
  if (score >= 55) return { text: "text-sky-300", bar: "bg-sky-400" };
  if (score >= 35) return { text: "text-muted-foreground", bar: "bg-muted-foreground" };
  return { text: "text-red-400", bar: "bg-red-500" };
}

/** HAWK score 0-100 shown as a number with a segmented meter. */
export default function ScoreMeter({ score, className }: { score: number; className?: string }) {
  const tone = scoreTone(score);
  const filled = Math.round(score / 10);
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <span className={cn("w-7 text-right font-mono text-sm font-semibold tabular-nums", tone.text)}>
        {score}
      </span>
      <div className="flex gap-px" aria-hidden>
        {Array.from({ length: 10 }).map((_, i) => (
          <span
            key={i}
            className={cn("h-3 w-1 rounded-[1px]", i < filled ? tone.bar : "bg-border")}
          />
        ))}
      </div>
    </div>
  );
}
