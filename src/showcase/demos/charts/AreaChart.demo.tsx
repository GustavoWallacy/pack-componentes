import { useState } from "react";
import { AreaChart, type AreaChartPoint } from "@/components/charts/AreaChart";
import { Card } from "@/components/cards/Card";

const days = Array.from({ length: 21 }, (_, i) => {
  const web = 300 + Math.round(120 * Math.sin(i / 2.5)) + i * 9;
  const store = 180 + Math.round(60 * Math.cos(i / 3)) + i * 4;
  return { i, web, store };
});
const label = (i: number) => `${String(i + 1).padStart(2, "0")}/10`;

const single: AreaChartPoint[] = days.map((d) => ({ label: label(d.i), value: d.web + d.store, key: label(d.i) }));
const layered: AreaChartPoint[] = days.map((d) => ({
  label: label(d.i),
  value: d.web + d.store,
  values: { web: d.web, store: d.store },
}));
const money = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

export default function AreaChartDemo() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Série única, linha de média, clicável">
        <AreaChart
          points={single}
          seriesName="Vendas"
          formatValue={money}
          showAverage
          selected={selected}
          onPointClick={(p, e) => {
            const k = p.key ?? p.label;
            setSelected((s) => (e.ctrlKey || e.metaKey ? [...s, k] : s.includes(k) ? [] : [k]));
          }}
        />
      </Card>
      <Card title="Camadas empilhadas">
        <AreaChart
          points={layered}
          seriesName="Total"
          formatValue={money}
          layers={[
            { key: "web", name: "Site", color: "var(--series-1)" },
            { key: "store", name: "Loja", color: "var(--series-2)" },
          ]}
        />
      </Card>
      <Card title="Com período anterior">
        <AreaChart
          points={single}
          seriesName="Este mês"
          formatValue={money}
          comparison={{ name: "Mês passado", values: single.map((p) => Math.round(p.value * 0.88)) }}
        />
      </Card>
      <Card title="Sem dados">
        <AreaChart points={[]} seriesName="Vendas" />
      </Card>
    </div>
  );
}
