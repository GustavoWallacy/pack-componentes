import { useState } from "react";
import { CounterChip } from "@/components/badges/CounterChip";

export default function CounterChipDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CounterChip items={[{ id: "online", label: "Online", value: 7, tone: "up", live: true }]} />
      <CounterChip
        ariaLabel="Resumo das tarefas"
        items={[
          { id: "open", label: "Abertas", shortLabel: "Ab", value: 12, tone: "warn", live: true },
          { id: "review", label: "Em revisão", shortLabel: "Rv", value: 4, tone: "info" },
          { id: "late", label: "Atrasadas", shortLabel: null, value: 2, tone: "down" },
        ]}
      />
      <CounterChip
        ariaLabel="Abrir a lista da equipe"
        open={open}
        onPress={() => setOpen(!open)}
        items={[{ id: "team", label: "Equipe", value: 9 }]}
      />
    </div>
  );
}
