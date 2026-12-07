import type { Launchpad, RiskFlag, RiskLevel, Token } from "../types.ts";
import { createRng, fakeAddress, randomWalk } from "./rng.ts";

type Seed = {
  symbol: string;
  name: string;
  narrative: string;
  launchpad: Launchpad;
  ageMinutes: number;
  marketCapUsd: number;
  hawkScore: number;
};

// Fictional tokens. Names are invented for the demo dataset.
const SEEDS: Seed[] = [
  { symbol: "KESTRL", name: "Kestrel Protocol", narrative: "AI agents", launchpad: "Raydium", ageMinutes: 4320, marketCapUsd: 18_400_000, hawkScore: 91 },
  { symbol: "BAOBAB", name: "Baobab Yield", narrative: "DeFi", launchpad: "Meteora", ageMinutes: 10080, marketCapUsd: 42_900_000, hawkScore: 87 },
  { symbol: "SAVNA", name: "Savanna Pay", narrative: "Payments", launchpad: "Orca", ageMinutes: 2880, marketCapUsd: 9_800_000, hawkScore: 84 },
  { symbol: "TALON", name: "Talon Compute", narrative: "DePIN", launchpad: "Raydium", ageMinutes: 1440, marketCapUsd: 6_200_000, hawkScore: 82 },
  { symbol: "MBUZI", name: "Mbuzi", narrative: "Memecoin", launchpad: "Pump.fun", ageMinutes: 38, marketCapUsd: 412_000, hawkScore: 74 },
  { symbol: "ZURI", name: "Zuri Labs", narrative: "Gaming", launchpad: "Moonshot", ageMinutes: 220, marketCapUsd: 1_350_000, hawkScore: 71 },
  { symbol: "UPEPO", name: "Upepo Wind", narrative: "RWA", launchpad: "Meteora", ageMinutes: 600, marketCapUsd: 2_700_000, hawkScore: 68 },
  { symbol: "SIMBA", name: "Simba Inu", narrative: "Memecoin", launchpad: "Pump.fun", ageMinutes: 12, marketCapUsd: 96_000, hawkScore: 52 },
  { symbol: "NYOTA", name: "Nyota Oracle", narrative: "Infrastructure", launchpad: "Raydium", ageMinutes: 5760, marketCapUsd: 12_100_000, hawkScore: 79 },
  { symbol: "KIBO", name: "Kibo Social", narrative: "SocialFi", launchpad: "Pump.fun", ageMinutes: 95, marketCapUsd: 680_000, hawkScore: 63 },
  { symbol: "RAFIKI", name: "Rafiki Dog", narrative: "Memecoin", launchpad: "Pump.fun", ageMinutes: 6, marketCapUsd: 41_000, hawkScore: 38 },
  { symbol: "JUA", name: "Jua Solar", narrative: "DePIN", launchpad: "Orca", ageMinutes: 3100, marketCapUsd: 5_400_000, hawkScore: 76 },
  { symbol: "TEMBO", name: "Tembo Vault", narrative: "DeFi", launchpad: "Meteora", ageMinutes: 840, marketCapUsd: 3_900_000, hawkScore: 66 },
  { symbol: "PUMZI", name: "Pumzi", narrative: "AI agents", launchpad: "Pump.fun", ageMinutes: 27, marketCapUsd: 230_000, hawkScore: 58 },
  { symbol: "KIMBI", name: "Kimbunga Cat", narrative: "Memecoin", launchpad: "Moonshot", ageMinutes: 3, marketCapUsd: 18_000, hawkScore: 22 },
  { symbol: "MAJI", name: "Maji Network", narrative: "Infrastructure", launchpad: "Raydium", ageMinutes: 7200, marketCapUsd: 27_600_000, hawkScore: 80 },
  { symbol: "NURU", name: "Nuru Index", narrative: "RWA", launchpad: "Orca", ageMinutes: 480, marketCapUsd: 1_900_000, hawkScore: 61 },
  { symbol: "DUMA", name: "Duma Rug", narrative: "Memecoin", launchpad: "Pump.fun", ageMinutes: 18, marketCapUsd: 64_000, hawkScore: 9 },
];

function riskFromScore(score: number, flags: RiskFlag[]): RiskLevel {
  if (flags.includes("mint_authority_active") || score < 25) return "critical";
  if (flags.length >= 3 || score < 50) return "elevated";
  if (flags.length >= 1) return "moderate";
  return "low";
}

function buildToken(seed: Seed, index: number): Token {
  const rng = createRng(1000 + index * 97);
  const fresh = seed.ageMinutes < 120;
  const weak = seed.hawkScore < 45;

  const flags: RiskFlag[] = [];
  if (weak && rng() > 0.3) flags.push("mint_authority_active");
  if (weak || (fresh && rng() > 0.6)) flags.push("concentrated_holders");
  if (fresh && rng() > 0.5) flags.push("sniper_heavy");
  if (weak && rng() > 0.4) flags.push("dev_sold");
  if (seed.marketCapUsd < 100_000) flags.push("low_liquidity");
  if (fresh && weak) flags.push("bundled_launch");
  if (seed.hawkScore < 65 && rng() > 0.6) flags.push("lp_unlocked");

  const supply = seed.symbol.length * 1e8 + rng() * 5e8;
  const drift = (seed.hawkScore - 50) / 4000;

  return {
    mint: fakeAddress(rng),
    symbol: seed.symbol,
    name: seed.name,
    narrative: seed.narrative,
    launchpad: seed.launchpad,
    ageMinutes: seed.ageMinutes,
    priceUsd: seed.marketCapUsd / supply,
    change1hPct: (rng() - 0.4) * (fresh ? 80 : 14),
    change24hPct: (rng() - 0.35) * (fresh ? 300 : 40),
    volume24hUsd: seed.marketCapUsd * (0.15 + rng() * (fresh ? 3 : 0.8)),
    liquidityUsd: seed.marketCapUsd * (0.05 + rng() * 0.12),
    marketCapUsd: seed.marketCapUsd,
    holders: Math.round(Math.sqrt(seed.marketCapUsd) * (2 + rng() * 4)),
    top10HolderPct: weak ? 45 + rng() * 40 : 12 + rng() * 22,
    buys1h: Math.round(20 + rng() * (fresh ? 900 : 300)),
    sells1h: Math.round(15 + rng() * (fresh ? 700 : 250)),
    mintAuthorityRevoked: !flags.includes("mint_authority_active"),
    freezeAuthorityRevoked: rng() > 0.1 || !weak,
    lpBurnedPct: flags.includes("lp_unlocked") ? Math.round(rng() * 30) : Math.round(80 + rng() * 20),
    devWallet: fakeAddress(rng),
    hawkScore: seed.hawkScore,
    risk: riskFromScore(seed.hawkScore, flags),
    flags,
    sparkline: randomWalk(rng, 32, drift, fresh ? 0.18 : 0.06),
  };
}

export const DEMO_TOKENS: Token[] = SEEDS.map(buildToken);
