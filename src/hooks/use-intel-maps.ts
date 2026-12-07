import { useMemo } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { intelQueries } from "@/lib/intel/queries.ts";
import type { Strategy, Token } from "@/lib/intel/types.ts";

/** Lookups shared by workspaces that join records to tokens or strategies. */
export function useTokenMap(): Map<string, Token> {
  const { data } = useSuspenseQuery(intelQueries.tokens());
  return useMemo(() => new Map(data.map((t) => [t.mint, t])), [data]);
}

export function useStrategyMap(): Map<string, Strategy> {
  const { data } = useSuspenseQuery(intelQueries.strategies());
  return useMemo(() => new Map(data.map((s) => [s.id, s])), [data]);
}
