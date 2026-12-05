import { Bell, CheckSquare, Truck } from "lucide-react";
import { PendingList, type PendingGroup } from "@/components/lists/PendingList";

const groups: PendingGroup[] = [
  {
    id: "approvals",
    title: "Approvals",
    icon: CheckSquare,
    count: "2",
    attention: true,
    items: [
      { id: "a1", title: "Refund request #4821", detail: "Alex Kim", meta: "2 days", status: "attention", onClick: () => {} },
      { id: "a2", title: "Discount over 20%", detail: "Sam Rivera", meta: "5 h", status: "pending", onClick: () => {} },
    ],
    footer: { label: "Open approvals", onClick: () => {} },
  },
  {
    id: "shipments",
    title: "Shipments",
    icon: Truck,
    count: "1/3",
    items: [
      { id: "s1", title: "Pallet 12 to Osaka", meta: "2:00 PM", status: "pending" },
      { id: "s2", title: "Parcel to Lisbon", meta: "done", status: "done" },
      { id: "s3", title: "Parcel to Austin", meta: "done", status: "done" },
    ],
  },
  { id: "reminders", title: "Reminders", icon: Bell, count: "0", items: [], empty: "Nothing pending." },
];

export default function PendingListDemo() {
  return (
    <div className="max-w-md">
      <PendingList total={3} groups={groups} storageKey="demo:pending-list" />
    </div>
  );
}
