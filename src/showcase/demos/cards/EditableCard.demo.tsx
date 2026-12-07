import { useState } from "react";
import { Card } from "@/components/cards/Card";
import { EditableCard } from "@/components/cards/EditableCard";
import { KpiCard } from "@/components/cards/KpiCard";

export default function EditableCardDemo() {
  const [editing, setEditing] = useState(true);
  const [last, setLast] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3 text-sm text-fg-2">
        <button
          type="button"
          onClick={() => setEditing((e) => !e)}
          className="rounded border border-[color:var(--line-2)] px-3 py-1.5 text-fg-1 hover:bg-[color:var(--line-1)]"
        >
          {editing ? "Sair do modo de edição" : "Entrar no modo de edição"}
        </button>
        {last && <span>Edição solicitada para: {last}</span>}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <EditableCard editing={editing} label="Receita" index={0} onEdit={() => setLast("Receita")}>
          <KpiCard label="Receita" value="R$ 18.420" change={{ value: 8.4, unit: "%" }} />
        </EditableCard>
        <EditableCard editing={editing} label="Pedidos" index={1} onEdit={() => setLast("Pedidos")}>
          <KpiCard label="Pedidos" value="312" change={{ value: -1.2, unit: "%" }} tone="green" />
        </EditableCard>
        <EditableCard editing={editing} label="Notas da semana" index={2} wide onEdit={() => setLast("Notas da semana")}>
          <Card title="Notas da semana">
            <p className="text-sm text-fg-2">Cards largos tremem menos.</p>
          </Card>
        </EditableCard>
      </div>
    </div>
  );
}
