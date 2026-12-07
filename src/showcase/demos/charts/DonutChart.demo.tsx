import { useState } from "react";
import { DonutChart, type DonutSlice } from "@/components/charts/DonutChart";
import { Card } from "@/components/cards/Card";

const status: DonutSlice[] = [
  { key: "paid", label: "Pagos", value: 134, tone: "green" },
  { key: "pending", label: "Pendentes", value: 40, tone: "amber" },
  { key: "canceled", label: "Cancelados", value: 18, tone: "red" },
  { key: "draft", label: "Rascunho", value: 9, tone: "neutral" },
];
const channels: DonutSlice[] = [
  { key: "web", label: "Site", value: 4210, fill: "var(--series-1)", details: [{ label: "Pedidos", value: "313" }] },
  { key: "store", label: "Loja", value: 2870, fill: "var(--series-2)" },
  { key: "phone", label: "Telefone", value: 1190, fill: "var(--series-4)" },
  { key: "app", label: "Aplicativo", value: 960, fill: "var(--series-3)" },
  { key: "mkt", label: "Marketplace", value: 640, fill: "var(--series-5)" },
  { key: "b2b", label: "B2B", value: 420, fill: "var(--series-6)" },
  { key: "social", label: "Redes sociais", value: 180, fill: "var(--series-1)" },
];

export default function DonutChartDemo() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <Card title="Número no centro">
        <DonutChart slices={status} center={{ value: "66,7%", label: "Pagos" }} footer="134 pagos de 201 pedidos" valueLabel="Pedidos" />
      </Card>
      <Card title="Clicável, agrupado em 6 partes">
        <DonutChart
          slices={channels}
          valueLabel="Visitas"
          selected={selected}
          onSliceClick={(s) => setSelected((cur) => (cur.includes(s.key) ? [] : [s.key]))}
          formatValue={(v) => v.toLocaleString("pt-BR")}
        />
      </Card>
      <Card title="% no anel, 8 partes">
        <DonutChart slices={channels} percentOnRing showPercent={false} maxParts={8} />
      </Card>
      <Card title="Vazio">
        <DonutChart slices={[]} />
      </Card>
    </div>
  );
}
