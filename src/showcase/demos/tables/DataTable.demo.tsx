import { useState } from "react";
import { DataTable, type DataTableColumn } from "@/components/tables/DataTable";

type Order = { id: string; customer: string; city: string; items: number; total: number; note: string; flagged?: boolean };

const orders: Order[] = [
  { id: "P-1001", customer: "Ana Souza", city: "Recife", items: 3, total: 128.5, note: "Embalagem para presente" },
  { id: "P-1002", customer: "Bruno Lima", city: "Curitiba", items: 1, total: 42, note: "Entrega padrão" },
  { id: "P-1003", customer: "Camila Ferreira", city: "Salvador", items: 6, total: 311.9, note: "Endereço divergente, conferir antes de enviar", flagged: true },
  { id: "P-1004", customer: "Diego Martins", city: "Porto Alegre", items: 2, total: 76.25, note: "Deixado na portaria" },
  { id: "P-1005", customer: "Elisa Rocha", city: "Belo Horizonte", items: 4, total: 189, note: "Entrega expressa" },
];

const money = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const columns: DataTableColumn<Order>[] = [
  { key: "customer", label: "Cliente", render: (o) => o.customer },
  { key: "city", label: "Cidade", render: (o) => o.city, hideOnMobile: true },
  { key: "items", label: "Itens", numeric: true, render: (o) => o.items, hideOnMobile: true },
  { key: "total", label: "Total", numeric: true, render: (o) => money(o.total) },
  { key: "note", label: "Observação", text: true, render: (o) => o.note, hideOnMobile: true },
];

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <h3 className="label-micro">{title}</h3>
      <div className="rounded-md border border-[color:var(--line-1)] bg-surface-2 p-3">{children}</div>
    </section>
  );
}

export default function DataTableDemo() {
  const [selected, setSelected] = useState<string[]>([]);
  return (
    <div className="flex flex-col gap-6">
      <Block title="Padrão (vira cards no celular)">
        <DataTable columns={columns} rows={orders} rowKey={(o) => o.id} />
      </Block>
      <Block title="Linhas clicáveis, seleção e linha de atenção">
        <DataTable
          columns={columns}
          rows={orders}
          rowKey={(o) => o.id}
          selected={selected}
          attention={(o) => !!o.flagged}
          onRowClick={(o, e) =>
            setSelected((s) => (e.ctrlKey || e.metaKey ? (s.includes(o.id) ? s.filter((x) => x !== o.id) : [...s, o.id]) : s.includes(o.id) && s.length === 1 ? [] : [o.id]))
          }
        />
      </Block>
      <Block title='Linhas compactas no celular (mobile="row") com altura máxima'>
        <DataTable columns={columns} rows={orders} rowKey={(o) => o.id} mobile="row" maxHeight="max-h-40" />
      </Block>
      <Block title="Vazia">
        <DataTable columns={columns} rows={[]} rowKey={(o: Order) => o.id} />
      </Block>
    </div>
  );
}
