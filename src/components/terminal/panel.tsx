import { cn } from "@/lib/utils.ts";

type PanelProps = {
  title?: string;
  /** Short mono label shown before the title, e.g. "RDR-01". */
  code?: string;
  actions?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
};

/** The terminal's base surface: a bordered card with a mono header strip. */
export default function Panel({
  title,
  code,
  actions,
  className,
  bodyClassName,
  children,
}: PanelProps) {
  return (
    <section
      className={cn(
        "flex min-w-0 flex-col rounded-md border bg-card/80 shadow-[inset_0_1px_0_0_oklch(1_0_0/4%)]",
        className,
      )}
    >
      {title && (
        <header className="flex items-center justify-between gap-3 border-b px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            {code && (
              <span className="font-mono text-[10px] tracking-wider text-primary">
                {code}
              </span>
            )}
            <h2 className="truncate font-mono text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
              {title}
            </h2>
          </div>
          {actions}
        </header>
      )}
      <div className={cn("min-w-0 flex-1 p-4", bodyClassName)}>{children}</div>
    </section>
  );
}
