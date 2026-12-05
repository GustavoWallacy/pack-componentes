import { useState } from "react";
import { BarChart, type BarChartBar } from "@/components/charts/BarChart";
import { Card } from "@/components/cards/Card";

const reasons: BarChartBar[] = [
  { key: "price", label: "Price too high", value: 42 },
  { key: "ship", label: "Slow shipping", value: 31 },
  { key: "size", label: "Wrong size", value: 24 },
  { key: "dmg", label: "Arrived damaged", value: 12 },
  { key: "o1", label: "Changed mind", value: 9 },
  { key: "o2", label: "Duplicate order", value: 7 },
  { key: "o3", label: "Found cheaper", value: 5 },
  { key: "o4", label: "Late payment", value: 3 },
  { key: "o5", label: "Wrong color", value: 2 },
];
const daily: BarChartBar[] = Array.from({ length: 14 }, (_, i) => ({
  key: `d${i}`,
  label: `10/${String(i + 1).padStart(2, "0")}`,
  value: 40 + ((i * 17) % 35),
}));
const tiers: BarChartBar[] = [
  { key: "a", label: "Junior Level", value: 12, fill: "var(--series-1)" },
  { key: "b", label: "Mid Level", value: 18, fill: "var(--series-2)" },
  { key: "c", label: "Senior Level", value: 9, fill: "var(--series-4)" },
  { key: "d", label: "Team Lead", value: 4, fill: "var(--series-3)" },
];

export default function BarChartDemo() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Horizontal (7 largest + Others)">
        <BarChart bars={reasons} label="Returns" />
      </Card>
      <Card title="Vertical with previous period">
        <BarChart
          orientation="vertical"
          bars={daily}
          label="Orders"
          comparison={{ label: "Last month", values: daily.map((d) => Math.round(d.value * 0.8)) }}
        />
      </Card>
      <Card title="Per-bar color, clickable (names that wrap)">
        <BarChart
          orientation="vertical"
          bars={tiers}
          label="Team members"
          selected={selected}
          onBarClick={(b) => setSelected((s) => (s.includes(b.key) ? [] : [b.key]))}
        />
      </Card>
      <Card title="Green, no values">
        <BarChart bars={tiers.slice(0, 3)} label="Team members" color="green" showValues={false} />
      </Card>
      <Card title="Empty">
        <BarChart bars={[]} label="Orders" />
      </Card>
    </div>
  );
}
