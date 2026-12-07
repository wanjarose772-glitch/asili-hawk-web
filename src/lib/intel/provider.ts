import type {
  AlertRule,
  Integration,
  Investigation,
  Position,
  Prediction,
  PrimeOpportunity,
  Strategy,
  Token,
  Wallet,
} from "./types.ts";

/**
 * The single contract every intelligence backend implements. The demo
 * provider below serves fixtures; a future provider can implement the same
 * methods against Helius, Birdeye, Solana RPC, a Postgres history store, or
 * Hercules Backend functions, with no UI changes.
 */
export type IntelProvider = {
  /** Shown in the UI so users always know where numbers come from. */
  source: "demo" | "live";
  snapshotLabel: string;
  listTokens: () => Promise<Token[]>;
  getToken: (mint: string) => Promise<Token | null>;
  listPrime: () => Promise<PrimeOpportunity[]>;
  listWallets: () => Promise<Wallet[]>;
  listInvestigations: () => Promise<Investigation[]>;
  listStrategies: () => Promise<Strategy[]>;
  listPredictions: () => Promise<Prediction[]>;
  getWatchlist: () => Promise<string[]>;
  listPositions: () => Promise<Position[]>;
  listAlerts: () => Promise<AlertRule[]>;
  listIntegrations: () => Promise<Integration[]>;
};
