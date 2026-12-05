import { useState } from "react";
import { AreaChart, type AreaChartPoint } from "@/components/charts/AreaChart";
import { Card } from "@/components/cards/Card";

const days = Array.from({ length: 21 }, (_, i) => {
  const web = 300 + Math.round(120 * Math.sin(i / 2.5)) + i * 9;
  const store = 180 + Math.round(60 * Math.cos(i / 3)) + i * 4;
  return { i, web, store };
});
const label = (i: number) => `10/${String(i + 1).padStart(2, "0")}`;

const single: AreaChartPoint[] = days.map((d) => ({ label: label(d.i), value: d.web + d.store, key: label(d.i) }));
const layered: AreaChartPoint[] = days.map((d) => ({
  label: label(d.i),
  value: d.web + d.store,
  values: { web: d.web, store: d.store },
}));
const money = (v: number) => `$${v.toLocaleString("en-US")}`;

export default function AreaChartDemo() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Single series, average line, clickable">
        <AreaChart
          points={single}
          seriesName="Sales"
          formatValue={money}
          showAverage
          selected={selected}
          onPointClick={(p, e) => {
            const k = p.key ?? p.label;
            setSelected((s) => (e.ctrlKey || e.metaKey ? [...s, k] : s.includes(k) ? [] : [k]));
          }}
        />
      </Card>
      <Card title="Stacked layers">
        <AreaChart
          points={layered}
          seriesName="Total"
          formatValue={money}
          layers={[
            { key: "web", name: "Web", color: "var(--series-1)" },
            { key: "store", name: "Store", color: "var(--series-2)" },
          ]}
        />
      </Card>
      <Card title="With previous period">
        <AreaChart
          points={single}
          seriesName="This month"
          formatValue={money}
          comparison={{ name: "Last month", values: single.map((p) => Math.round(p.value * 0.88)) }}
        />
      </Card>
      <Card title="Empty data">
        <AreaChart points={[]} seriesName="Sales" />
      </Card>
    </div>
  );
}
