import { describe, expect, it } from "vitest";
import { backtestEquity, buildPositionRows, summarizePredictions } from "./analytics.ts";
import type { Prediction, Token } from "./types.ts";

function prediction(overrides: Partial<Prediction>): Prediction {
  return {
    id: "P", tokenSymbol: "T", strategyId: "s", issuedDaysAgo: 1, direction: "long",
    confidence: 0.6, targetPct: 20, horizonHours: 24, outcome: "hit", realizedPct: 10,
    ...overrides,
  };
}

describe("summarizePredictions", () => {
  it("excludes pending calls from hit rate and average", () => {
    const stats = summarizePredictions([
      prediction({ outcome: "hit", realizedPct: 20 }),
      prediction({ outcome: "miss", realizedPct: -10 }),
      prediction({ outcome: "pending", realizedPct: null }),
    ]);
    expect(stats).toEqual({ resolved: 2, hits: 1, pending: 1, hitRatePct: 50, avgRealizedPct: 5 });
  });

  it("returns zeros for an empty ledger", () => {
    expect(summarizePredictions([]).hitRatePct).toBe(0);
  });
});

describe("backtestEquity", () => {
  it("compounds oldest first at the given risk fraction", () => {
    const curve = backtestEquity(
      [prediction({ issuedDaysAgo: 1, realizedPct: -50 }), prediction({ issuedDaysAgo: 5, realizedPct: 100 })],
      0.5,
    );
    // +50% then -25%: 1.5 * 0.75 = 1.125
    expect(curve[0]).toBe(0);
    expect(curve[1]).toBeCloseTo(50);
    expect(curve[2]).toBeCloseTo(12.5);
  });
});

describe("buildPositionRows", () => {
  it("marks positions to price and skips unknown tokens", () => {
    const token = { mint: "m1", priceUsd: 2 } as Token;
    const rows = buildPositionRows(
      [{ tokenMint: "m1", quantity: 10, avgEntryUsd: 1 }, { tokenMint: "missing", quantity: 1, avgEntryUsd: 1 }],
      new Map([["m1", token]]),
    );
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ valueUsd: 20, pnlUsd: 10, pnlPct: 100 });
  });
});
