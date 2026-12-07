import { Card } from "@/components/cards/Card";

export default function CardDemo() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card title="Resumo da semana" action={<a href="#/cards/Card" className="text-xs text-acento-texto hover:underline">Ver tudo</a>}>
        <p className="text-sm text-fg-2">Os pedidos subiram 12% em relação à semana passada, puxados pelo canal do site.</p>
      </Card>
      <Card>
        <p className="text-sm text-fg-2">Um card sem cabeçalho: só a superfície de vidro e o conteúdo.</p>
      </Card>
    </div>
  );
}
