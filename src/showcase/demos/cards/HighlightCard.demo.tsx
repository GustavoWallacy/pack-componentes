import { HighlightCard } from "@/components/cards/HighlightCard";

export default function HighlightCardDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <HighlightCard
        title="Melhor vendedor"
        person={{ name: "Ana Souza", rank: 1, value: "R$ 48.210", detail: "38 pedidos", ringColor: "var(--series-1)" }}
      />
      <HighlightCard title="Segundo lugar" person={{ name: "Bruno Lima", rank: 2, value: "R$ 41.980", detail: "31 pedidos" }} />
      <HighlightCard title="Melhor vendedor" person={null} />
    </div>
  );
}
