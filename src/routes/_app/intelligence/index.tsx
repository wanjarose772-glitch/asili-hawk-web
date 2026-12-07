import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs.tsx";
import Panel from "@/components/terminal/panel.tsx";
import StatTile from "@/components/terminal/stat-tile.tsx";
import TokenTable from "@/components/terminal/token-table.tsx";
import WorkspaceHeader from "@/components/terminal/workspace-header.tsx";
import { useTokenMap } from "@/hooks/use-intel-maps.ts";
import { intelQueries } from "@/lib/intel/queries.ts";
import InvestigationCard from "./-components/investigation-card.tsx";
import WalletTable from "./-components/wallet-table.tsx";

export const Route = createFileRoute("/_app/intelligence/")({
  head: () => ({ meta: [{ title: "HAWK INTELLIGENCE · ASILI HAWK" }] }),
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(intelQueries.tokens()),
      context.queryClient.ensureQueryData(intelQueries.wallets()),
      context.queryClient.ensureQueryData(intelQueries.investigations()),
    ]),
  component: IntelligencePage,
});

function IntelligencePage() {
  const { data: tokens } = useSuspenseQuery(intelQueries.tokens());
  const { data: wallets } = useSuspenseQuery(intelQueries.wallets());
  const { data: investigations } = useSuspenseQuery(intelQueries.investigations());
  const tokenMap = useTokenMap();

  const openCases = investigations.filter((i) => i.status !== "closed").length;
  const smartMoney = wallets.filter((w) => w.category === "smart_money").length;
  const byScore = tokens.slice().sort((a, b) => b.hawkScore - a.hawkScore);

  return (
    <>
      <WorkspaceHeader
        code="INT-03 · HAWK INTELLIGENCE"
        title="Research, wallet forensics and risk investigations"
        description="Open a token dossier, profile wallet behaviour, and follow active risk cases. Addresses shown are synthetic and do not correspond to real accounts."
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile label="Tokens researched" value={tokens.length} />
        <StatTile label="Wallets profiled" value={wallets.length} />
        <StatTile label="Smart-money wallets" value={smartMoney} tone="signal" />
        <StatTile label="Open cases" value={openCases} tone="down" />
      </div>

      <Tabs defaultValue="tokens">
        <TabsList className="font-mono">
          <TabsTrigger value="tokens" className="cursor-pointer text-xs">TOKEN RESEARCH</TabsTrigger>
          <TabsTrigger value="wallets" className="cursor-pointer text-xs">WALLET INTEL</TabsTrigger>
          <TabsTrigger value="cases" className="cursor-pointer text-xs">INVESTIGATIONS</TabsTrigger>
        </TabsList>
        <TabsContent value="tokens" className="pt-3">
          <Panel title="Select a token to open its dossier" code="TKN" bodyClassName="p-0">
            <TokenTable tokens={byScore} />
          </Panel>
        </TabsContent>
        <TabsContent value="wallets" className="pt-3">
          <Panel title="Wallet behaviour profiles" code="WLT" bodyClassName="p-0">
            <WalletTable wallets={wallets} tokens={tokenMap} />
          </Panel>
        </TabsContent>
        <TabsContent value="cases" className="pt-3">
          <div className="grid gap-4 lg:grid-cols-2">
            {investigations.map((inv) => (
              <InvestigationCard key={inv.id} investigation={inv} token={tokenMap.get(inv.tokenMint)} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </>
  );
}
