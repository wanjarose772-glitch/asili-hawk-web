import { Badge } from "@/components/ui/badge.tsx";

type WorkspaceHeaderProps = {
  code: string;
  title: string;
  description: string;
  actions?: React.ReactNode;
};

/** Title block shared by every workspace. */
export default function WorkspaceHeader({ code, title, description, actions }: WorkspaceHeaderProps) {
  return (
    <div className="flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] tracking-[0.2em] text-primary">{code}</span>
          <Badge variant="outline" className="rounded-sm font-mono text-[10px] tracking-wider text-amber-300">
            DEMO DATA
          </Badge>
        </div>
        <h1 className="font-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm text-muted-foreground">{description}</p>
      </div>
      {actions && <div className="flex shrink-0 gap-2">{actions}</div>}
    </div>
  );
}
