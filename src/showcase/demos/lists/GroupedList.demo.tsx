import { useState } from "react";
import { BarChart3, Package, Users } from "lucide-react";
import { GroupedList, type GroupedListGroup, type GroupedListOption } from "@/components/lists/GroupedList";

const groups: GroupedListGroup[] = [
  { id: "sales", label: "Sales", description: "Revenue and orders", icon: BarChart3 },
  { id: "stock", label: "Inventory", description: "Stock levels", icon: Package },
  { id: "people", label: "Customers", description: "Accounts and activity", icon: Users },
];

const options: GroupedListOption[] = [
  { id: "revenue", label: "Revenue", group: "sales", explanation: "Total value of paid orders in the period, before refunds." },
  { id: "orders", label: "Orders", group: "sales", detail: "Count of paid orders" },
  { id: "aov", label: "Average order value", group: "sales", disabled: true, detail: "Already used in slot 2" },
  { id: "low-stock", label: "Low stock items", group: "stock" },
  { id: "turnover", label: "Turnover rate", group: "stock", explanation: "How many times the stock was sold and replaced." },
  { id: "new", label: "New customers", group: "people" },
  { id: "returning", label: "Returning customers", group: "people" },
];

export default function GroupedListDemo() {
  const [single, setSingle] = useState(["revenue"]);
  const [multi, setMulti] = useState(["orders", "new"]);
  const [mode, setMode] = useState<"total" | "percent">("total");
  return (
    <div className="grid max-w-3xl gap-6 md:grid-cols-2">
      <GroupedList
        title="Metric (single choice)"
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
      <GroupedList title="Columns (multiple, min 1)" groups={groups} options={options} selected={multi} onChange={setMulti} multiple minimum={1} />
    </div>
  );
}
