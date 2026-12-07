/** Deterministic pseudo-random helpers so server and client renders match. */

export function createRng(seed: number) {
  let state = seed >>> 0;
  return () => {
    // mulberry32
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BASE58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

/** Fake, address-shaped identifier. Never a real on-chain account. */
export function fakeAddress(rng: () => number, length = 44): string {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += BASE58[Math.floor(rng() * BASE58.length)];
  }
  return out;
}

export function randomWalk(
  rng: () => number,
  points: number,
  drift: number,
  volatility: number,
): number[] {
  const out: number[] = [1];
  for (let i = 1; i < points; i++) {
    const prev = out[i - 1];
    const next = prev * (1 + drift + (rng() - 0.5) * volatility);
    out.push(Math.max(0.05, next));
  }
  return out;
}
