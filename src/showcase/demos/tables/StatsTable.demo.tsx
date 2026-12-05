import { useState } from "react";
import { StatsTable, type StatsTableSection } from "@/components/tables/StatsTable";

type Sale = { region: string; channel: string; orders: number };
const sales: Sale[] = [
  { region: "North", channel: "Web", orders: 120 },
  { region: "North", channel: "Store", orders: 45 },
  { region: "North", channel: "Phone", orders: 12 },
  { region: "South", channel: "Web", orders: 80 },
  { region: "South", channel: "Store", orders: 64 },
  { region: "East", channel: "Web", orders: 95 },
  { region: "East", channel: "Phone", orders: 0 },
  { region: "West", channel: "Store", orders: 58 },
];
const regions = ["North", "South", "East", "West"];
const channels = ["Web", "Store", "Phone"];

const sum = (rows: Sale[]) => rows.reduce((s, r) => s + r.orders, 0);

export default function StatsTableDemo() {
  const [sel, setSel] = useState<{ region: string | null; channel: string | null }>({ region: null, channel: null });
  const onSelect = (section: string, key: string | null) => setSel((s) => ({ ...s, [section]: key }));
  // Each section is sliced by the OTHER section's selection.
  const byChannel = sales.filter((r) => !sel.channel || r.channel === sel.channel);
  const byRegion = sales.filter((r) => !sel.region || r.region === sel.region);
  const sections: [StatsTableSection, StatsTableSection] = [
    {
      id: "region",
      title: "Region",
      valueLabel: "Orders",
      rows: regions.map((r) => ({ key: r, label: r, value: sum(byChannel.filter((x) => x.region === r)) })),
      total: sum(byChannel),
      selected: sel.region,
    },
    {
      id: "channel",
      title: "Channel",
      valueLabel: "Orders",
      rows: channels.map((c) => ({ key: c, label: c, value: sum(byRegion.filter((x) => x.channel === c)) })),
      total: sum(byRegion),
      selected: sel.channel,
    },
  ];
  return (
    <div className="max-w-sm rounded-md border border-[color:var(--line-1)] bg-surface-2 p-3">
      <StatsTable sections={sections} onSelect={onSelect} />
    </div>
  );
}
