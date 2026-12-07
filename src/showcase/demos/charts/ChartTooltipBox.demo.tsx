import { ChartTooltipBox } from "@/components/charts/ChartTooltipBox";

export default function ChartTooltipBoxDemo() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <ChartTooltipBox
        title="7 de outubro (quarta-feira)"
        lines={[
          { label: "Vendas", value: "R$ 1.592,73", color: "var(--series-1)", delta: { text: "+120 vs média", positive: true } },
          { label: "Mês anterior", value: "R$ 1.310,00", color: "var(--fg-3)" },
        ]}
      />
      <ChartTooltipBox
        title="Site"
        color="var(--series-2)"
        lines={[
          { label: "Visitas", value: "4.210" },
          { label: "Pedidos", value: "313" },
          { label: "Participação", value: "43,1%", delta: { text: "-0.6pp", positive: false } },
        ]}
      />
    </div>
  );
}
