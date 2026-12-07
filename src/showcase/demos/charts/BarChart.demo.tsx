import { useState } from "react";
import { BarChart, type BarChartBar } from "@/components/charts/BarChart";
import { Card } from "@/components/cards/Card";

const reasons: BarChartBar[] = [
  { key: "price", label: "Preço alto demais", value: 42 },
  { key: "ship", label: "Entrega demorada", value: 31 },
  { key: "size", label: "Tamanho errado", value: 24 },
  { key: "dmg", label: "Chegou danificado", value: 12 },
  { key: "o1", label: "Desistência", value: 9 },
  { key: "o2", label: "Pedido duplicado", value: 7 },
  { key: "o3", label: "Achou mais barato", value: 5 },
  { key: "o4", label: "Pagamento atrasado", value: 3 },
  { key: "o5", label: "Cor errada", value: 2 },
];
const daily: BarChartBar[] = Array.from({ length: 14 }, (_, i) => ({
  key: `d${i}`,
  label: `${String(i + 1).padStart(2, "0")}/10`,
  value: 40 + ((i * 17) % 35),
}));
const tiers: BarChartBar[] = [
  { key: "a", label: "Nível Júnior", value: 12, fill: "var(--series-1)" },
  { key: "b", label: "Nível Pleno", value: 18, fill: "var(--series-2)" },
  { key: "c", label: "Nível Sênior", value: 9, fill: "var(--series-4)" },
  { key: "d", label: "Líder de Equipe", value: 4, fill: "var(--series-3)" },
];

export default function BarChartDemo() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Horizontal (7 maiores + Outros)">
        <BarChart bars={reasons} label="Devoluções" />
      </Card>
      <Card title="Vertical com período anterior">
        <BarChart
          orientation="vertical"
          bars={daily}
          label="Pedidos"
          comparison={{ label: "Mês passado", values: daily.map((d) => Math.round(d.value * 0.8)) }}
        />
      </Card>
      <Card title="Cor por barra, clicável (nomes que quebram linha)">
        <BarChart
          orientation="vertical"
          bars={tiers}
          label="Integrantes da equipe"
          selected={selected}
          onBarClick={(b) => setSelected((s) => (s.includes(b.key) ? [] : [b.key]))}
        />
      </Card>
      <Card title="Verde, sem valores">
        <BarChart bars={tiers.slice(0, 3)} label="Integrantes da equipe" color="green" showValues={false} />
      </Card>
      <Card title="Vazio">
        <BarChart bars={[]} label="Pedidos" />
      </Card>
    </div>
  );
}
