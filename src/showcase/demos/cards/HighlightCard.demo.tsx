import { HighlightCard } from "@/components/cards/HighlightCard";

export default function HighlightCardDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <HighlightCard
        title="Top seller"
        person={{ name: "Alex Kim", rank: 1, value: "$48,210", detail: "38 orders", ringColor: "var(--series-1)" }}
      />
      <HighlightCard title="Runner-up" person={{ name: "Sam Rivera", rank: 2, value: "$41,980", detail: "31 orders" }} />
      <HighlightCard title="Top seller" person={null} />
    </div>
  );
}
