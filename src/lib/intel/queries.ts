import { queryOptions } from "@tanstack/react-query";
import { demoProvider } from "./demo/index.ts";
import type { IntelProvider } from "./provider.ts";

/** Swap this binding to a live provider once real data services exist. */
export const intel: IntelProvider = demoProvider;

// Demo data never changes, so cache it for the session.
const STATIC = { staleTime: Infinity } as const;

export const intelQueries = {
  tokens: () => queryOptions({ queryKey: ["intel", "tokens"], queryFn: intel.listTokens, ...STATIC }),
  token: (mint: string) =>
    queryOptions({ queryKey: ["intel", "token", mint], queryFn: () => intel.getToken(mint), ...STATIC }),
  prime: () => queryOptions({ queryKey: ["intel", "prime"], queryFn: intel.listPrime, ...STATIC }),
  wallets: () => queryOptions({ queryKey: ["intel", "wallets"], queryFn: intel.listWallets, ...STATIC }),
  investigations: () =>
    queryOptions({ queryKey: ["intel", "investigations"], queryFn: intel.listInvestigations, ...STATIC }),
  strategies: () => queryOptions({ queryKey: ["intel", "strategies"], queryFn: intel.listStrategies, ...STATIC }),
  predictions: () => queryOptions({ queryKey: ["intel", "predictions"], queryFn: intel.listPredictions, ...STATIC }),
  watchlist: () => queryOptions({ queryKey: ["intel", "watchlist"], queryFn: intel.getWatchlist, ...STATIC }),
  positions: () => queryOptions({ queryKey: ["intel", "positions"], queryFn: intel.listPositions, ...STATIC }),
  alerts: () => queryOptions({ queryKey: ["intel", "alerts"], queryFn: intel.listAlerts, ...STATIC }),
  integrations: () =>
    queryOptions({ queryKey: ["intel", "integrations"], queryFn: intel.listIntegrations, ...STATIC }),
};
