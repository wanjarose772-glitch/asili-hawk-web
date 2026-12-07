import { useLocation } from "@tanstack/react-router";
import { SignInButton } from "@/components/ui/signin.tsx";
import { site } from "@/lib/site.ts";
import HawkLogo from "./hawk-logo.tsx";
import SolPriceTicker from "./ticker.tsx";

export default function TerminalTopbar() {
  const { pathname } = useLocation();
  const current = site.nav.find((n) => pathname.startsWith(n.to));
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-3 border-b bg-background/90 px-4 backdrop-blur">
      <HawkLogo compact className="md:hidden" />
      <div className="min-w-0 flex-1">
        <p className="truncate font-mono text-[11px] tracking-[0.18em] text-muted-foreground">
          <span className="text-primary">{current?.code ?? "HWK"}</span>
          <span className="px-2">/</span>
          {current?.label ?? "TERMINAL"}
        </p>
      </div>
      <SolPriceTicker />
      <span className="hidden items-center gap-1.5 rounded-sm border border-amber-500/30 bg-amber-500/10 px-2 py-1 font-mono text-[10px] tracking-wider text-amber-300 sm:flex">
        <span className="size-1.5 rounded-full bg-amber-400" />
        DEMO MODE · NOT LIVE
      </span>
      <SignInButton size="sm" variant="ghost" />
    </header>
  );
}
