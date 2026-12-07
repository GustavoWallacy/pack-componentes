import { EmptyCard } from "@/components/cards/EmptyCard";

export default function EmptyCardDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <EmptyCard title="Devoluções por motivo" />
      <EmptyCard title="Principais cidades" message="Nada para mostrar ainda. Volte depois dos primeiros pedidos." />
    </div>
  );
}
