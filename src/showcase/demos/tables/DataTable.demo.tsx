import { useState } from "react";
import { DataTable, type DataTableColumn } from "@/components/tables/DataTable";

type Order = { id: string; customer: string; city: string; items: number; total: number; note: string; flagged?: boolean };

const orders: Order[] = [
  { id: "A-1001", customer: "Alex Kim", city: "Lisbon", items: 3, total: 128.5, note: "Gift wrap requested" },
  { id: "A-1002", customer: "Sam Rivera", city: "Austin", items: 1, total: 42, note: "Standard delivery" },
  { id: "A-1003", customer: "Jordan Lee", city: "Osaka", items: 6, total: 311.9, note: "Address mismatch, check before shipping", flagged: true },
  { id: "A-1004", customer: "Taylor Brooks", city: "Toronto", items: 2, total: 76.25, note: "Left at the front desk" },
  { id: "A-1005", customer: "Morgan Diaz", city: "Berlin", items: 4, total: 189, note: "Express delivery" },
];

const money = (v: number) => v.toLocaleString("en-US", { style: "currency", currency: "USD" });

const columns: DataTableColumn<Order>[] = [
  { key: "customer", label: "Customer", render: (o) => o.customer },
  { key: "city", label: "City", render: (o) => o.city, hideOnMobile: true },
  { key: "items", label: "Items", numeric: true, render: (o) => o.items, hideOnMobile: true },
  { key: "total", label: "Total", numeric: true, render: (o) => money(o.total) },
  { key: "note", label: "Note", text: true, render: (o) => o.note, hideOnMobile: true },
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
      <Block title="Default (cards on mobile)">
        <DataTable columns={columns} rows={orders} rowKey={(o) => o.id} />
      </Block>
      <Block title="Clickable rows, selection and attention row">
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
      <Block title='Compact rows on mobile (mobile="row") with max height'>
        <DataTable columns={columns} rows={orders} rowKey={(o) => o.id} mobile="row" maxHeight="max-h-40" />
      </Block>
      <Block title="Empty">
        <DataTable columns={columns} rows={[]} rowKey={(o: Order) => o.id} />
      </Block>
    </div>
  );
}
