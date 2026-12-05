import { EmptyCard } from "@/components/cards/EmptyCard";

export default function EmptyCardDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <EmptyCard title="Returns by reason" />
      <EmptyCard title="Top cities" message="Nothing to show yet. Check back after the first orders." />
    </div>
  );
}
