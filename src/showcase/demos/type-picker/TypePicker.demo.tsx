import { useState } from "react";
import { BarChart3, LineChart, PieChart, Table2 } from "lucide-react";
import { TypePicker } from "@/components/type-picker/TypePicker";
import { inScreenOrder } from "@/components/type-picker/typeOrder";

type Kind = "donut" | "bar" | "table" | "line";
type Mode = "total" | "percent";

const ICONS = { donut: PieChart, line: LineChart, bar: BarChart3, table: Table2 } as const;
const LABELS: Record<Kind, string> = { donut: "Rosca", line: "Linhas", bar: "Barras", table: "Tabela" };

export default function TypePickerDemo() {
  const [kind, setKind] = useState<Kind>("donut");
  const [kind2, setKind2] = useState<"donut" | "bar">("bar");
  const [mode, setMode] = useState<Mode>("total");

  return (
    <div className="flex max-w-md flex-col gap-6">
      <TypePicker
        title="Tipo de gráfico (3 opções)"
        value={kind}
        onChange={setKind}
        options={inScreenOrder<Kind>(["table", "bar", "donut", "line"]).slice(0, 3).map((id) => ({
          id,
          label: LABELS[id],
          icon: ICONS[id],
        }))}
      />
      <TypePicker
        title="Duas opções dividem a linha"
        value={kind2}
        onChange={setKind2}
        options={[
          { id: "donut", label: "Rosca", icon: PieChart },
          { id: "bar", label: "Barras", icon: BarChart3 },
        ]}
      />
      <TypePicker
        title="Com prévia do número"
        value={mode}
        onChange={setMode}
        options={[
          { id: "total", label: "Total", preview: "1.284" },
          { id: "percent", label: "Em %", preview: "68%" },
        ]}
      />
    </div>
  );
}
