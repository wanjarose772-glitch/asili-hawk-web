import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import HawkLogo from "@/components/terminal/hawk-logo.tsx";
import { site } from "@/lib/site.ts";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ASILI HAWK · Solana Intelligence Terminal" },
      { name: "description", content: site.tagline },
    ],
  }),
  component: Landing,
});

const PRINCIPLES = [
  { k: "Ensemble conviction", v: "Six independent strategies. A token reaches PRIME only when several agree." },
  { k: "Integrity first", v: "Mint and freeze authority, LP burn, bundling and sniper concentration checked before anything else." },
  { k: "Accountable memory", v: "Every call is logged with confidence and horizon, then resolved against the outcome." },
];

function Landing() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-background">
      {/* Terminal grid backdrop */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,oklch(1_0_0/3%)_1px,transparent_1px),linear-gradient(to_bottom,oklch(1_0_0/3%)_1px,transparent_1px)] bg-[size:48px_48px]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <HawkLogo />
        <span className="hidden rounded-sm border border-amber-500/30 bg-amber-500/10 px-2 py-1 font-mono text-[10px] tracking-wider text-amber-300 sm:inline">
          FOUNDATION BUILD · DEMO DATA
        </span>
      </header>

      <main className="relative mx-auto max-w-6xl px-6 pt-12 pb-20 sm:pt-20">
        <p className="font-mono text-xs tracking-[0.3em] text-primary">SOLANA · INSTITUTIONAL INTELLIGENCE</p>
        <h1 className="max-w-4xl pt-5 font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl">
          See the chain the way a hawk sees the savanna.
        </h1>
        <p className="max-w-2xl pt-6 text-lg text-muted-foreground">
          ASILI HAWK is a research terminal for Solana tokens: launch monitoring, conviction ranking, wallet forensics,
          strategy performance and an auditable prediction memory, in one workspace.
        </p>
        <div className="flex flex-wrap gap-3 pt-8">
          <Button size="lg" className="px-5" nativeButton={false} render={<Link to="/overview" />}>
            Open terminal <ArrowRight />
          </Button>
          <Button size="lg" variant="secondary" className="px-5" nativeButton={false} render={<Link to="/radar" />}>
            View HAWK RADAR
          </Button>
        </div>
        <p className="flex items-center gap-2 pt-4 text-xs text-muted-foreground">
          <ShieldCheck className="size-3.5 text-emerald-400" />
          Read-only analytics. No wallet connection, no trade execution. Current figures are labelled demo data.
        </p>

        <div className="grid gap-3 pt-16 sm:grid-cols-2 lg:grid-cols-3">
          {site.nav.slice(1).map((item, i) => (
            <motion.div
              key={item.to}
              initial={{ y: 12 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06, ease: "easeOut" }}
            >
              <Link
                to={item.to}
                className="group flex h-full cursor-pointer flex-col gap-3 rounded-md border bg-card/70 p-5 backdrop-blur transition-colors hover:border-primary/40"
              >
                <div className="flex items-center justify-between">
                  <item.icon className="size-5 text-primary" />
                  <span className="font-mono text-[10px] text-muted-foreground">{item.code}</span>
                </div>
                <h2 className="font-display text-base font-semibold tracking-wide">{item.label}</h2>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-6 border-t pt-12 mt-16 md:grid-cols-3">
          {PRINCIPLES.map((p) => (
            <div key={p.k}>
              <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">{p.k}</p>
              <p className="pt-2 text-sm text-muted-foreground">{p.v}</p>
            </div>
          ))}
        </div>
      </main>

      <footer className="relative border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} ASILI HAWK. Not financial advice.</span>
          <span className="font-mono">Data source: demo fixtures · no live connectivity</span>
        </div>
      </footer>
    </div>
  );
}
