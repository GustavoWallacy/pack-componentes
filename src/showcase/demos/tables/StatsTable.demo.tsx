import { useState } from "react";
import { StatsTable, type StatsTableSection } from "@/components/tables/StatsTable";

type Sale = { region: string; channel: string; orders: number };
const sales: Sale[] = [
  { region: "Norte", channel: "Site", orders: 120 },
  { region: "Norte", channel: "Loja", orders: 45 },
  { region: "Norte", channel: "Telefone", orders: 12 },
  { region: "Sul", channel: "Site", orders: 80 },
  { region: "Sul", channel: "Loja", orders: 64 },
  { region: "Leste", channel: "Site", orders: 95 },
  { region: "Leste", channel: "Telefone", orders: 0 },
  { region: "Oeste", channel: "Loja", orders: 58 },
];
const regions = ["Norte", "Sul", "Leste", "Oeste"];
const channels = ["Site", "Loja", "Telefone"];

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
      title: "Região",
      valueLabel: "Pedidos",
      rows: regions.map((r) => ({ key: r, label: r, value: sum(byChannel.filter((x) => x.region === r)) })),
      total: sum(byChannel),
      selected: sel.region,
    },
    {
      id: "channel",
      title: "Canal",
      valueLabel: "Pedidos",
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
