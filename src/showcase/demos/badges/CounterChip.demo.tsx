import { useState } from "react";
import { CounterChip } from "@/components/badges/CounterChip";

export default function CounterChipDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CounterChip items={[{ id: "online", label: "Online", value: 7, tone: "up", live: true }]} />
      <CounterChip
        ariaLabel="Task summary"
        items={[
          { id: "open", label: "Open", shortLabel: "Op", value: 12, tone: "warn", live: true },
          { id: "review", label: "In review", shortLabel: "Rv", value: 4, tone: "info" },
          { id: "late", label: "Late", shortLabel: null, value: 2, tone: "down" },
        ]}
      />
      <CounterChip
        ariaLabel="Open the team list"
        open={open}
        onPress={() => setOpen(!open)}
        items={[{ id: "team", label: "Team", value: 9 }]}
      />
    </div>
  );
}
