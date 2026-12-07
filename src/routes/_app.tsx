import { createFileRoute, Outlet } from "@tanstack/react-router";
import MobileNav from "@/components/terminal/mobile-nav.tsx";
import TerminalSidebar from "@/components/terminal/terminal-sidebar.tsx";
import TerminalTopbar from "@/components/terminal/terminal-topbar.tsx";

export const Route = createFileRoute("/_app")({
  component: TerminalLayout,
});

function TerminalLayout() {
  return (
    <div className="flex h-dvh overflow-hidden bg-background">
      <TerminalSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <TerminalTopbar />
        <main className="flex-1 overflow-y-auto bg-[radial-gradient(ellipse_at_top,oklch(0.8_0.16_75/5%),transparent_55%)] pb-20 md:pb-0">
          <div className="mx-auto max-w-[1440px] space-y-6 p-4 sm:p-6">
            <Outlet />
          </div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
