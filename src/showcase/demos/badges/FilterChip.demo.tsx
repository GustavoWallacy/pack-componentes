import { useState } from "react";
import { FilterChip } from "@/components/badges/FilterChip";

const initial = [
  { label: "Categoria", value: "Livros" },
  { label: "Período", value: "01/10 - 16/10" },
  { label: "Responsável", value: "Ana Souza" },
];

export default function FilterChipDemo() {
  const [chips, setChips] = useState(initial);
  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((c) => (
        <FilterChip key={c.label} {...c} onRemove={() => setChips((l) => l.filter((x) => x.label !== c.label))} />
      ))}
      {chips.length === 0 && (
        <button className="text-xs text-acento-texto underline" onClick={() => setChips(initial)}>
          Restaurar filtros
        </button>
      )}
    </div>
  );
}
