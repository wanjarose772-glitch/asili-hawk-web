import type { LucideIcon } from "lucide-react";
import { Brain, Crosshair, History, LayoutDashboard, Radar, Sparkles, Target } from "lucide-react";
import type { RoutePath } from "@/router.tsx";

type NavItem = {
  label: string;
  short: string;
  code: string;
  to: RoutePath;
  icon: LucideIcon;
  description: string;
};

type Site = {
  name: string;
  tagline: string;
  logoUrl: string;
  nav: NavItem[];
};

export const site: Site = {
  name: "ASILI HAWK",
  tagline: "Institutional-grade Solana intelligence terminal: discovery, conviction, wallet forensics, strategies and memory.",
  logoUrl: "https://hercules-cdn.com/file_3V4WDAPc1GX2W2DZ8yQ82TnO",
  nav: [
    { label: "Overview", short: "Home", code: "HWK-00", to: "/overview", icon: LayoutDashboard, description: "Terminal summary across every workspace." },
    { label: "HAWK RADAR", short: "Radar", code: "RDR-01", to: "/radar", icon: Radar, description: "Live token discovery and new-launch monitoring." },
    { label: "HAWK PRIME", short: "Prime", code: "PRM-02", to: "/prime", icon: Target, description: "Highest-conviction opportunities." },
    { label: "HAWK INTELLIGENCE", short: "Intel", code: "INT-03", to: "/intelligence", icon: Brain, description: "Token research, wallet intelligence and risk investigations." },
    { label: "HAWK STRATEGIES", short: "Strats", code: "STR-04", to: "/strategies", icon: Sparkles, description: "Independent analytical strategies and their performance." },
    { label: "HAWK MEMORY", short: "Memory", code: "MEM-05", to: "/memory", icon: History, description: "Historical predictions, outcomes and backtesting." },
    { label: "HAWK COMMAND", short: "Command", code: "CMD-06", to: "/command", icon: Crosshair, description: "Watchlists, portfolio monitoring and alerts." },
  ],
};
