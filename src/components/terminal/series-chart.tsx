import { useId } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart.tsx";

const config = {
  value: { label: "Value", color: "var(--chart-1)" },
} satisfies ChartConfig;

type SeriesChartProps = {
  data: number[];
  /** Label for each x position, e.g. "T-12" or "D5". */
  xLabel: (index: number) => string;
  format?: (v: number) => string;
  className?: string;
  color?: string;
};

/** Area chart used for price paths and equity curves. */
export default function SeriesChart({ data, xLabel, format, className, color = "var(--chart-1)" }: SeriesChartProps) {
  const rows = data.map((value, i) => ({ x: xLabel(i), value }));
  // Unique per instance: several charts share a page.
  const id = `fill-${useId().replace(/[^a-z0-9]/gi, "")}`;
  return (
    <ChartContainer config={config} className={className ?? "aspect-auto h-56 w-full"}>
      <AreaChart data={rows} margin={{ left: 0, right: 8, top: 8, bottom: 0 }}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis dataKey="x" tickLine={false} axisLine={false} minTickGap={24} fontSize={10} />
        <YAxis tickLine={false} axisLine={false} width={48} fontSize={10} tickFormatter={format} domain={["auto", "auto"]} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Area dataKey="value" type="monotone" stroke={color} strokeWidth={1.5} fill={`url(#${id})`} isAnimationActive={false} />
      </AreaChart>
    </ChartContainer>
  );
}
