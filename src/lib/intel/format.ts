import type { RiskLevel } from "./types.ts";

const compact = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatUsd(value: number): string {
  const sign = value < 0 ? "-" : "";
  return `${sign}$${compact.format(Math.abs(value))}`;
}

/** Tiny memecoin prices need significant digits, not fixed decimals. */
export function formatPrice(value: number): string {
  if (value === 0) return "$0";
  if (value >= 1) return `$${value.toFixed(3)}`;
  return `$${value.toPrecision(3)}`;
}

export function formatPct(value: number, digits = 1): string {
  return `${value >= 0 ? "+" : ""}${value.toFixed(digits)}%`;
}

export function formatCount(value: number): string {
  return compact.format(value);
}

export function formatAge(minutes: number): string {
  if (minutes < 60) return `${Math.round(minutes)}m`;
  if (minutes < 1440) return `${Math.round(minutes / 60)}h`;
  return `${Math.round(minutes / 1440)}d`;
}

export function shortAddress(address: string): string {
  return `${address.slice(0, 4)}…${address.slice(-4)}`;
}

export const RISK_LABEL: Record<RiskLevel, string> = {
  low: "Low",
  moderate: "Moderate",
  elevated: "Elevated",
  critical: "Critical",
};

export const FLAG_LABEL: Record<string, string> = {
  mint_authority_active: "Mint authority active",
  freeze_authority_active: "Freeze authority active",
  lp_unlocked: "LP unlocked",
  concentrated_holders: "Concentrated holders",
  dev_sold: "Developer sold",
  bundled_launch: "Bundled launch",
  sniper_heavy: "Sniper heavy",
  low_liquidity: "Low liquidity",
};
