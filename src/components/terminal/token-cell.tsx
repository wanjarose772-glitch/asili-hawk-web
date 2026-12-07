import { Link } from "@tanstack/react-router";
import type { Token } from "@/lib/intel/types.ts";

/** Symbol + name that links to the token's research dossier. */
export default function TokenCell({ token }: { token: Token }) {
  return (
    <Link
      to="/intelligence/token/$mint"
      params={{ mint: token.mint }}
      className="group flex min-w-0 cursor-pointer items-center gap-2.5"
    >
      <span className="flex size-7 shrink-0 items-center justify-center rounded-sm border bg-secondary font-mono text-[10px] font-semibold text-primary">
        {token.symbol.slice(0, 2)}
      </span>
      <span className="min-w-0">
        <span className="block truncate font-mono text-sm font-semibold group-hover:text-primary">
          {token.symbol}
        </span>
        <span className="block truncate text-xs text-muted-foreground">{token.name}</span>
      </span>
    </Link>
  );
}
