import { Card } from "@/components/cards/Card";

export default function CardDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card title="Weekly summary" action={<a href="#/cards/Card" className="text-xs text-acento-texto hover:underline">View all</a>}>
        <p className="text-sm text-fg-2">Orders are up 12% compared with last week, led by the web channel.</p>
      </Card>
      <Card>
        <p className="text-sm text-fg-2">A card without a header: just the glass surface and the content.</p>
      </Card>
    </div>
  );
}
