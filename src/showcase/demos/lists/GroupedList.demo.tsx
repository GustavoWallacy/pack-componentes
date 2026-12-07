import { useState } from "react";
import { BarChart3, Package, Users } from "lucide-react";
import { GroupedList, type GroupedListGroup, type GroupedListOption } from "@/components/lists/GroupedList";

const groups: GroupedListGroup[] = [
  { id: "sales", label: "Vendas", description: "Receita e pedidos", icon: BarChart3 },
  { id: "stock", label: "Estoque", description: "Níveis de estoque", icon: Package },
  { id: "people", label: "Clientes", description: "Contas e atividade", icon: Users },
];

const options: GroupedListOption[] = [
  { id: "revenue", label: "Receita", group: "sales", explanation: "Valor total dos pedidos pagos no período, antes dos reembolsos." },
  { id: "orders", label: "Pedidos", group: "sales", detail: "Quantidade de pedidos pagos" },
  { id: "aov", label: "Ticket médio", group: "sales", disabled: true, detail: "Já usado no espaço 2" },
  { id: "low-stock", label: "Itens com estoque baixo", group: "stock" },
  { id: "turnover", label: "Giro de estoque", group: "stock", explanation: "Quantas vezes o estoque foi vendido e reposto." },
  { id: "new", label: "Clientes novos", group: "people" },
  { id: "returning", label: "Clientes recorrentes", group: "people" },
];

export default function GroupedListDemo() {
  const [single, setSingle] = useState(["revenue"]);
  const [multi, setMulti] = useState(["orders", "new"]);
  const [mode, setMode] = useState<"total" | "percent">("total");
  return (
    <div className="grid max-w-3xl gap-6 md:grid-cols-2">
      <GroupedList
        title="Métrica (escolha única)"
        groups={groups}
        options={options}
        selected={single}
        onChange={setSingle}
        selectedExtra={(id) =>
          id === "revenue" ? (
            <div className="flex gap-2 text-xs">
              {(["total", "percent"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => setMode(m)}
                  className={`rounded-full border px-2 py-0.5 ${mode === m ? "border-[color:var(--accent-color)] text-acento-texto" : "border-[color:var(--line-2)] text-fg-3"}`}
                >
                  {m === "total" ? "Total" : "%"}
                </button>
              ))}
            </div>
          ) : null
        }
      />
      <GroupedList title="Colunas (múltipla, mínimo 1)" groups={groups} options={options} selected={multi} onChange={setMulti} multiple minimum={1} />
    </div>
  );
}
