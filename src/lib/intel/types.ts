/**
 * Domain model for ASILI HAWK. Every data source (demo, Helius, Birdeye,
 * Solana RPC, a Postgres-backed history store) maps its payloads into these
 * shapes, so the UI never depends on a vendor format.
 */

export type RiskLevel = "low" | "moderate" | "elevated" | "critical";

export type Launchpad = "Pump.fun" | "Raydium" | "Meteora" | "Orca" | "Moonshot";

export type RiskFlag =
  | "mint_authority_active"
  | "freeze_authority_active"
  | "lp_unlocked"
  | "concentrated_holders"
  | "dev_sold"
  | "bundled_launch"
  | "sniper_heavy"
  | "low_liquidity";

export type Token = {
  mint: string;
  symbol: string;
  name: string;
  narrative: string;
  launchpad: Launchpad;
  /** Minutes since launch, relative to the demo snapshot time. */
  ageMinutes: number;
  priceUsd: number;
  change1hPct: number;
  change24hPct: number;
  volume24hUsd: number;
  liquidityUsd: number;
  marketCapUsd: number;
  holders: number;
  top10HolderPct: number;
  buys1h: number;
  sells1h: number;
  mintAuthorityRevoked: boolean;
  freezeAuthorityRevoked: boolean;
  lpBurnedPct: number;
  devWallet: string;
  /** 0-100 composite conviction score from the strategy ensemble. */
  hawkScore: number;
  risk: RiskLevel;
  flags: RiskFlag[];
  /** Normalized recent price path, oldest first. */
  sparkline: number[];
};

export type PrimeOpportunity = {
  tokenMint: string;
  thesis: string;
  catalysts: string[];
  entryZoneUsd: [number, number];
  invalidationUsd: number;
  targetPct: number;
  /** Strategy ids that independently flagged this token. */
  agreeingStrategies: string[];
  confidence: number;
};

export type WalletCategory =
  | "smart_money"
  | "insider"
  | "sniper"
  | "fresh_wallet"
  | "developer"
  | "market_maker";

export type Wallet = {
  address: string;
  label: string;
  category: WalletCategory;
  winRatePct: number;
  pnl30dUsd: number;
  trades30d: number;
  avgHoldMinutes: number;
  lastActiveMinutes: number;
  /** Token mints the wallet currently holds. */
  holdings: string[];
  linkedWallets: number;
};

export type InvestigationStatus = "open" | "monitoring" | "closed";

export type Investigation = {
  id: string;
  title: string;
  tokenMint: string;
  severity: RiskLevel;
  status: InvestigationStatus;
  openedMinutesAgo: number;
  summary: string;
  findings: string[];
  walletsInvolved: string[];
};

export type StrategyStatus = "active" | "paused" | "research";

export type Strategy = {
  id: string;
  name: string;
  code: string;
  description: string;
  status: StrategyStatus;
  inputs: string[];
  signals30d: number;
  winRatePct: number;
  avgReturnPct: number;
  maxDrawdownPct: number;
  sharpe: number;
  /** Cumulative return % per day over the last 30 demo days. */
  equityCurve: number[];
};

export type PredictionOutcome = "hit" | "miss" | "pending";

export type Prediction = {
  id: string;
  tokenSymbol: string;
  strategyId: string;
  issuedDaysAgo: number;
  direction: "long" | "avoid";
  confidence: number;
  targetPct: number;
  horizonHours: number;
  outcome: PredictionOutcome;
  realizedPct: number | null;
};

export type Position = {
  tokenMint: string;
  quantity: number;
  avgEntryUsd: number;
};

export type AlertChannel = "in_app" | "telegram";

export type AlertRule = {
  id: string;
  name: string;
  condition: string;
  channel: AlertChannel;
  enabled: boolean;
};

export type IntegrationStatus = "demo" | "not_connected" | "planned";

export type Integration = {
  id: "solana_rpc" | "helius" | "birdeye" | "postgres" | "telegram";
  name: string;
  purpose: string;
  status: IntegrationStatus;
};
