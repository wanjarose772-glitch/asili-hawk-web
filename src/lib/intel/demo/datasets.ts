import type {
  AlertRule,
  Integration,
  Investigation,
  Position,
  Prediction,
  PrimeOpportunity,
  Strategy,
  Wallet,
  WalletCategory,
} from "../types.ts";
import { createRng, fakeAddress, randomWalk } from "./rng.ts";
import { DEMO_TOKENS } from "./tokens.ts";

function mintOf(symbol: string): string {
  const token = DEMO_TOKENS.find((t) => t.symbol === symbol);
  if (!token) throw new Error(`Demo token ${symbol} missing`);
  return token.mint;
}

// ---------- Strategies ----------
type StrategySeed = Omit<Strategy, "equityCurve"> & { drift: number };

const STRATEGY_SEEDS: StrategySeed[] = [
  { id: "smart-flow", code: "SF-01", name: "Smart Money Flow", description: "Tracks net inflow from wallets with a proven 90-day win rate above 60%.", status: "active", inputs: ["Wallet labels", "Swap events", "Holder deltas"], signals30d: 46, winRatePct: 63.0, avgReturnPct: 18.4, maxDrawdownPct: 14.2, sharpe: 1.9, drift: 0.012 },
  { id: "launch-integrity", code: "LI-02", name: "Launch Integrity", description: "Scores new launches on authority revocation, LP lock, bundling and sniper concentration.", status: "active", inputs: ["Mint account", "LP state", "First-block buyers"], signals30d: 212, winRatePct: 71.7, avgReturnPct: 6.1, maxDrawdownPct: 8.9, sharpe: 2.3, drift: 0.008 },
  { id: "volume-anomaly", code: "VA-03", name: "Volume Anomaly", description: "Flags organic volume breakouts against a 7-day baseline, filtering wash-trade patterns.", status: "active", inputs: ["OHLCV", "Unique traders", "Trade size distribution"], signals30d: 88, winRatePct: 54.5, avgReturnPct: 11.2, maxDrawdownPct: 21.6, sharpe: 1.2, drift: 0.006 },
  { id: "narrative-rotation", code: "NR-04", name: "Narrative Rotation", description: "Measures capital rotation between sector narratives such as AI agents, DePIN and RWA.", status: "active", inputs: ["Sector tags", "Aggregate volume", "Social velocity"], signals30d: 19, winRatePct: 57.9, avgReturnPct: 24.7, maxDrawdownPct: 26.3, sharpe: 1.1, drift: 0.009 },
  { id: "liquidity-depth", code: "LD-05", name: "Liquidity Depth", description: "Avoids tokens whose pool depth cannot absorb realistic exit sizes.", status: "paused", inputs: ["Pool reserves", "Price impact curves"], signals30d: 0, winRatePct: 66.1, avgReturnPct: 4.3, maxDrawdownPct: 5.4, sharpe: 1.7, drift: 0.003 },
  { id: "dev-behaviour", code: "DB-06", name: "Developer Behaviour", description: "Models developer wallet history: prior launches, sell timing and linked wallets.", status: "research", inputs: ["Deployer history", "Wallet clustering"], signals30d: 0, winRatePct: 0, avgReturnPct: 0, maxDrawdownPct: 0, sharpe: 0, drift: 0.001 },
];

export const DEMO_STRATEGIES: Strategy[] = STRATEGY_SEEDS.map(({ drift, ...s }, i) => {
  const rng = createRng(5000 + i * 31);
  const walk = randomWalk(rng, 30, drift, 0.06);
  return { ...s, equityCurve: walk.map((v) => (v - 1) * 100) };
});

// ---------- Prime ----------
export const DEMO_PRIME: PrimeOpportunity[] = [
  { tokenMint: mintOf("KESTRL"), thesis: "Sustained smart-money accumulation while price consolidates above launch range. Authorities revoked, LP burned.", catalysts: ["14 tracked wallets added in 48h", "Volume 2.4x 7-day baseline", "AI agents narrative leading rotation"], entryZoneUsd: [0, 0], invalidationUsd: 0, targetPct: 42, agreeingStrategies: ["smart-flow", "volume-anomaly", "narrative-rotation", "launch-integrity"], confidence: 0.82 },
  { tokenMint: mintOf("BAOBAB"), thesis: "Deep liquidity and low holder concentration. Steady organic growth in unique traders.", catalysts: ["Top-10 holders below 20%", "Unique traders +31% week over week"], entryZoneUsd: [0, 0], invalidationUsd: 0, targetPct: 28, agreeingStrategies: ["smart-flow", "launch-integrity", "liquidity-depth"], confidence: 0.77 },
  { tokenMint: mintOf("SAVNA"), thesis: "Early payments narrative with clean launch profile and rising holder base.", catalysts: ["Holder count +18% in 24h", "No developer sells detected"], entryZoneUsd: [0, 0], invalidationUsd: 0, targetPct: 55, agreeingStrategies: ["launch-integrity", "volume-anomaly"], confidence: 0.69 },
  { tokenMint: mintOf("TALON"), thesis: "DePIN rotation beneficiary. Smart-money entries clustered over the last 12 hours.", catalysts: ["6 tracked wallets entered", "Narrative strength rising"], entryZoneUsd: [0, 0], invalidationUsd: 0, targetPct: 60, agreeingStrategies: ["smart-flow", "narrative-rotation"], confidence: 0.64 },
].map((p) => {
  const token = DEMO_TOKENS.find((t) => t.mint === p.tokenMint);
  const price = token?.priceUsd ?? 0;
  return { ...p, entryZoneUsd: [price * 0.94, price * 1.01], invalidationUsd: price * 0.82 } satisfies PrimeOpportunity;
});

// ---------- Wallets ----------
type WalletSeed = { label: string; category: WalletCategory; winRatePct: number; pnl30dUsd: number; holdings: string[] };

const WALLET_SEEDS: WalletSeed[] = [
  { label: "Cluster Alpha-7", category: "smart_money", winRatePct: 68, pnl30dUsd: 412_000, holdings: ["KESTRL", "TALON", "BAOBAB"] },
  { label: "Serengeti Fund (unverified)", category: "smart_money", winRatePct: 61, pnl30dUsd: 238_500, holdings: ["BAOBAB", "MAJI"] },
  { label: "Early Bird 3", category: "sniper", winRatePct: 44, pnl30dUsd: 91_200, holdings: ["MBUZI", "SIMBA", "PUMZI"] },
  { label: "Deployer DUMA", category: "developer", winRatePct: 12, pnl30dUsd: 57_800, holdings: ["DUMA"] },
  { label: "Linked Cluster K-2", category: "insider", winRatePct: 81, pnl30dUsd: 164_000, holdings: ["RAFIKI", "KIMBI"] },
  { label: "Fresh 0x91", category: "fresh_wallet", winRatePct: 0, pnl30dUsd: -2_400, holdings: ["KIMBI"] },
  { label: "MM Desk Rho", category: "market_maker", winRatePct: 52, pnl30dUsd: 73_000, holdings: ["NYOTA", "MAJI", "JUA"] },
  { label: "Cluster Beta-2", category: "smart_money", winRatePct: 59, pnl30dUsd: 128_900, holdings: ["SAVNA", "KESTRL"] },
];

export const DEMO_WALLETS: Wallet[] = WALLET_SEEDS.map((w, i) => {
  const rng = createRng(7000 + i * 13);
  return {
    address: fakeAddress(rng),
    label: w.label,
    category: w.category,
    winRatePct: w.winRatePct,
    pnl30dUsd: w.pnl30dUsd,
    trades30d: Math.round(20 + rng() * 300),
    avgHoldMinutes: Math.round(w.category === "sniper" ? 3 + rng() * 20 : 120 + rng() * 4000),
    lastActiveMinutes: Math.round(rng() * 600),
    holdings: w.holdings.map(mintOf),
    linkedWallets: Math.round(rng() * (w.category === "insider" ? 40 : 6)),
  };
});

// ---------- Investigations ----------
export const DEMO_INVESTIGATIONS: Investigation[] = [
  { id: "INV-0142", title: "Bundled launch with dev sell-off", tokenMint: mintOf("DUMA"), severity: "critical", status: "open", openedMinutesAgo: 14, summary: "Deployer funded 11 wallets that bought in the first block, then routed proceeds back to the deployer.", findings: ["11 first-block buyers share a funding source", "Mint authority still active", "Deployer sold 38% of supply within 9 minutes"], walletsInvolved: [DEMO_WALLETS[3].address] },
  { id: "INV-0141", title: "Insider cluster rotating across fresh memecoins", tokenMint: mintOf("RAFIKI"), severity: "elevated", status: "monitoring", openedMinutesAgo: 190, summary: "A linked wallet cluster enters new Pump.fun launches seconds after deployment and exits within minutes.", findings: ["Cluster K-2 linked to 34 wallets", "Average hold under 6 minutes", "Present in 3 launches today"], walletsInvolved: [DEMO_WALLETS[4].address] },
  { id: "INV-0139", title: "Sniper concentration on MBUZI", tokenMint: mintOf("MBUZI"), severity: "moderate", status: "monitoring", openedMinutesAgo: 34, summary: "Snipers hold an estimated 22% of supply. Monitoring for coordinated exit.", findings: ["7 sniper wallets in first 3 blocks", "LP burned, authorities revoked"], walletsInvolved: [DEMO_WALLETS[2].address] },
  { id: "INV-0133", title: "Market-maker wash pattern review", tokenMint: mintOf("NYOTA"), severity: "low", status: "closed", openedMinutesAgo: 4320, summary: "Suspected wash volume resolved as legitimate two-sided market making.", findings: ["Counterparties diverse", "Spread consistent with MM activity"], walletsInvolved: [DEMO_WALLETS[6].address] },
];

// ---------- Predictions (Memory) ----------
function buildPredictions(): Prediction[] {
  const rng = createRng(9100);
  const symbols = DEMO_TOKENS.map((t) => t.symbol);
  const strategies = DEMO_STRATEGIES.filter((s) => s.status !== "research");
  const out: Prediction[] = [];
  for (let i = 0; i < 40; i++) {
    const strategy = strategies[Math.floor(rng() * strategies.length)];
    const issuedDaysAgo = Math.floor(i * 0.75);
    const pending = issuedDaysAgo < 1;
    const hit = rng() < strategy.winRatePct / 100;
    const targetPct = Math.round(10 + rng() * 50);
    const direction = rng() > 0.2 ? "long" : "avoid";
    out.push({
      id: `PRD-${String(1200 - i).padStart(4, "0")}`,
      tokenSymbol: symbols[Math.floor(rng() * symbols.length)],
      strategyId: strategy.id,
      issuedDaysAgo,
      direction,
      confidence: 0.5 + rng() * 0.45,
      targetPct,
      horizonHours: [24, 72, 168][Math.floor(rng() * 3)],
      outcome: pending ? "pending" : hit ? "hit" : "miss",
      realizedPct: pending ? null : hit ? targetPct * (0.9 + rng() * 0.6) : -(5 + rng() * 25),
    });
  }
  return out;
}

export const DEMO_PREDICTIONS: Prediction[] = buildPredictions();

// ---------- Command ----------
export const DEMO_WATCHLIST: string[] = ["KESTRL", "SAVNA", "MBUZI", "NYOTA", "JUA"].map(mintOf);

export const DEMO_POSITIONS: Position[] = [
  { symbol: "KESTRL", qty: 120_000, entry: 0.85 },
  { symbol: "BAOBAB", qty: 40_000, entry: 1.1 },
  { symbol: "TALON", qty: 300_000, entry: 0.7 },
  { symbol: "ZURI", qty: 900_000, entry: 1.25 },
].map(({ symbol, qty, entry }) => {
  const token = DEMO_TOKENS.find((t) => t.symbol === symbol);
  return { tokenMint: mintOf(symbol), quantity: qty, avgEntryUsd: (token?.priceUsd ?? 0) * entry };
});

export const DEMO_ALERTS: AlertRule[] = [
  { id: "AL-1", name: "Prime signal issued", condition: "Any token enters HAWK PRIME", channel: "telegram", enabled: true },
  { id: "AL-2", name: "Watchlist risk escalation", condition: "Watchlist token risk rises to elevated or critical", channel: "in_app", enabled: true },
  { id: "AL-3", name: "Smart money entry", condition: "3+ smart-money wallets buy the same token within 1h", channel: "telegram", enabled: false },
  { id: "AL-4", name: "Position drawdown", condition: "Any position falls 15% below entry", channel: "in_app", enabled: true },
];

export const INTEGRATIONS: Integration[] = [
  { id: "solana_rpc", name: "Solana RPC", purpose: "Account, mint and transaction reads", status: "not_connected" },
  { id: "helius", name: "Helius", purpose: "Enhanced transactions, webhooks, wallet history", status: "not_connected" },
  { id: "birdeye", name: "Birdeye", purpose: "Prices, OHLCV, token market data", status: "not_connected" },
  { id: "postgres", name: "PostgreSQL", purpose: "Long-term prediction and backtest history", status: "planned" },
  { id: "telegram", name: "Telegram", purpose: "Alert delivery to channels and DMs", status: "not_connected" },
];
