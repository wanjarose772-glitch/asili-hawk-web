import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site.ts";
import HawkLogo from "./hawk-logo.tsx";

export default function TerminalSidebar() {
  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r bg-sidebar md:flex">
      <div className="flex h-14 items-center border-b px-4">
        <HawkLogo />
      </div>
      <nav className="flex-1 space-y-0.5 overflow-y-auto p-2">
        <p className="px-2 pt-2 pb-2 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
          WORKSPACES
        </p>
        {site.nav.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group flex cursor-pointer items-center gap-3 rounded-sm border border-transparent px-2.5 py-2 text-sidebar-foreground/80 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground data-[status=active]:border-primary/25 data-[status=active]:bg-primary/10 data-[status=active]:text-primary"
          >
            <item.icon className="size-4 shrink-0" />
            <span className="min-w-0 flex-1 truncate text-[13px] font-medium tracking-wide">
              {item.label}
            </span>
            <span className="font-mono text-[9px] text-muted-foreground">{item.code.slice(-2)}</span>
          </Link>
        ))}
      </nav>
      <div className="border-t p-3">
        <div className="rounded-sm border border-amber-500/25 bg-amber-500/5 p-2.5">
          <p className="font-mono text-[10px] tracking-wider text-amber-300">DATA SOURCE: DEMO</p>
          <p className="pt-1 text-[11px] leading-snug text-muted-foreground">
            No live Solana connection. All figures are illustrative fixtures.
          </p>
        </div>
      </div>
    </aside>
  );
}
