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
          {editing ? "Leave edit mode" : "Enter edit mode"}
        </button>
        {last && <span>Edit requested for: {last}</span>}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <EditableCard editing={editing} label="Revenue" index={0} onEdit={() => setLast("Revenue")}>
          <KpiCard label="Revenue" value="$18,420" change={{ value: 8.4, unit: "%" }} />
        </EditableCard>
        <EditableCard editing={editing} label="Orders" index={1} onEdit={() => setLast("Orders")}>
          <KpiCard label="Orders" value="312" change={{ value: -1.2, unit: "%" }} tone="green" />
        </EditableCard>
        <EditableCard editing={editing} label="Weekly notes" index={2} wide onEdit={() => setLast("Weekly notes")}>
          <Card title="Weekly notes">
            <p className="text-sm text-fg-2">Wide cards shake less.</p>
          </Card>
        </EditableCard>
      </div>
    </div>
  );
}
