import { useState } from "react";
import { DonutChart, type DonutSlice } from "@/components/charts/DonutChart";
import { Card } from "@/components/cards/Card";

const status: DonutSlice[] = [
  { key: "paid", label: "Paid", value: 134, tone: "green" },
  { key: "pending", label: "Pending", value: 40, tone: "amber" },
  { key: "canceled", label: "Canceled", value: 18, tone: "red" },
  { key: "draft", label: "Draft", value: 9, tone: "neutral" },
];
const channels: DonutSlice[] = [
  { key: "web", label: "Web", value: 4210, fill: "var(--series-1)", details: [{ label: "Orders", value: "313" }] },
  { key: "store", label: "Store", value: 2870, fill: "var(--series-2)" },
  { key: "phone", label: "Phone", value: 1190, fill: "var(--series-4)" },
  { key: "app", label: "Mobile app", value: 960, fill: "var(--series-3)" },
  { key: "mkt", label: "Marketplace", value: 640, fill: "var(--series-5)" },
  { key: "b2b", label: "B2B", value: 420, fill: "var(--series-6)" },
  { key: "social", label: "Social", value: 180, fill: "var(--series-1)" },
];

export default function DonutChartDemo() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card title="Center number">
        <DonutChart slices={status} center={{ value: "66.7%", label: "Paid" }} footer="134 paid of 201 orders" valueLabel="Orders" />
      </Card>
      <Card title="Clickable, grouped to 6 parts">
        <DonutChart
          slices={channels}
          valueLabel="Visits"
          selected={selected}
          onSliceClick={(s) => setSelected((cur) => (cur.includes(s.key) ? [] : [s.key]))}
          formatValue={(v) => v.toLocaleString("en-US")}
        />
      </Card>
      <Card title="% on the ring, 8 parts">
        <DonutChart slices={channels} percentOnRing showPercent={false} maxParts={8} />
      </Card>
      <Card title="Empty">
        <DonutChart slices={[]} />
      </Card>
    </div>
  );
}
