import type { Position, Prediction, Token } from "./types.ts";

export type PositionRow = Position & { token: Token; valueUsd: number; pnlUsd: number; pnlPct: number };

/** Marks each position to the token's current price. Unknown tokens are skipped. */
export function buildPositionRows(positions: Position[], tokens: Map<string, Token>): PositionRow[] {
  return positions.flatMap((p) => {
    const token = tokens.get(p.tokenMint);
    if (!token) return [];
    const valueUsd = p.quantity * token.priceUsd;
    const costUsd = p.quantity * p.avgEntryUsd;
    return [{ ...p, token, valueUsd, pnlUsd: valueUsd - costUsd, pnlPct: costUsd ? ((valueUsd - costUsd) / costUsd) * 100 : 0 }];
  });
}

export type PredictionStats = {
  resolved: number;
  hits: number;
  pending: number;
  hitRatePct: number;
  avgRealizedPct: number;
};

/** Summary of resolved predictions. Pending ones are excluded from rates. */
export function summarizePredictions(predictions: Prediction[]): PredictionStats {
  const resolved = predictions.filter((p) => p.outcome !== "pending");
  const hits = resolved.filter((p) => p.outcome === "hit").length;
  const realized = resolved.reduce((sum, p) => sum + (p.realizedPct ?? 0), 0);
  return {
    resolved: resolved.length,
    hits,
    pending: predictions.length - resolved.length,
    hitRatePct: resolved.length ? (hits / resolved.length) * 100 : 0,
    avgRealizedPct: resolved.length ? realized / resolved.length : 0,
  };
}

/**
 * Equal-weight backtest: each resolved prediction risks the same fraction of
 * equity, compounded in issue order (oldest first). Returns equity % per step.
 */
export function backtestEquity(predictions: Prediction[], riskFraction: number): number[] {
  const ordered = predictions
    .filter((p) => p.outcome !== "pending" && p.realizedPct !== null)
    .slice()
    .sort((a, b) => b.issuedDaysAgo - a.issuedDaysAgo);
  let equity = 1;
  const curve = [0];
  for (const p of ordered) {
    equity *= 1 + riskFraction * ((p.realizedPct ?? 0) / 100);
    curve.push((equity - 1) * 100);
  }
  return curve;
}
