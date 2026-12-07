import { Link } from "@tanstack/react-router";
import { site } from "@/lib/site.ts";

export default function MobileNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex border-t bg-sidebar/95 backdrop-blur md:hidden">
      {site.nav.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className="flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-1 py-2 text-muted-foreground data-[status=active]:text-primary"
        >
          <item.icon className="size-4" />
          <span className="truncate font-mono text-[9px] tracking-wide">{item.short}</span>
        </Link>
      ))}
    </nav>
  );
}
