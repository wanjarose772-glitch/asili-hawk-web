import type { IntelProvider } from "../provider.ts";
import {
  DEMO_ALERTS,
  DEMO_INVESTIGATIONS,
  DEMO_POSITIONS,
  DEMO_PREDICTIONS,
  DEMO_PRIME,
  DEMO_STRATEGIES,
  DEMO_WALLETS,
  DEMO_WATCHLIST,
  INTEGRATIONS,
} from "./datasets.ts";
import { DEMO_TOKENS } from "./tokens.ts";

/** Static demo fixtures. No network calls, no live market data. */
export const demoProvider: IntelProvider = {
  source: "demo",
  snapshotLabel: "Static demo snapshot",
  listTokens: async () => DEMO_TOKENS,
  getToken: async (mint) => DEMO_TOKENS.find((t) => t.mint === mint) ?? null,
  listPrime: async () => DEMO_PRIME,
  listWallets: async () => DEMO_WALLETS,
  listInvestigations: async () => DEMO_INVESTIGATIONS,
  listStrategies: async () => DEMO_STRATEGIES,
  listPredictions: async () => DEMO_PREDICTIONS,
  getWatchlist: async () => DEMO_WATCHLIST,
  listPositions: async () => DEMO_POSITIONS,
  listAlerts: async () => DEMO_ALERTS,
  listIntegrations: async () => INTEGRATIONS,
};
