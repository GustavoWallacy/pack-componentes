import { Bell, CheckSquare, Truck } from "lucide-react";
import { PendingList, type PendingGroup } from "@/components/lists/PendingList";

const groups: PendingGroup[] = [
  {
    id: "approvals",
    title: "Aprovações",
    icon: CheckSquare,
    count: "2",
    attention: true,
    items: [
      { id: "a1", title: "Pedido de reembolso #4821", detail: "Ana Souza", meta: "2 dias", status: "attention", onClick: () => {} },
      { id: "a2", title: "Desconto acima de 20%", detail: "Bruno Lima", meta: "5 h", status: "pending", onClick: () => {} },
    ],
    footer: { label: "Abrir aprovações", onClick: () => {} },
  },
  {
    id: "shipments",
    title: "Envios",
    icon: Truck,
    count: "1/3",
    items: [
      { id: "s1", title: "Palete 12 para Manaus", meta: "14:00", status: "pending" },
      { id: "s2", title: "Encomenda para Recife", meta: "feito", status: "done" },
      { id: "s3", title: "Encomenda para Goiânia", meta: "feito", status: "done" },
    ],
  },
  { id: "reminders", title: "Lembretes", icon: Bell, count: "0", items: [], empty: "Nada pendente." },
];

export default function PendingListDemo() {
  return (
    <div className="max-w-md">
      <PendingList total={3} groups={groups} storageKey="demo:pending-list" />
    </div>
  );
}
