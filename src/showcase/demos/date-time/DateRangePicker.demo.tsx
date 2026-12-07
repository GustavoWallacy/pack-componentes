import { useState } from "react";
import { DateRangePicker, DateRangePanel, type DateRange, type DateRangePreset } from "@/components/date-time/DateRangePicker";

const TODAY = "2026-10-16";
const presets: DateRangePreset[] = [
  { id: "today", label: "Hoje", range: { from: "2026-10-16", to: "2026-10-16" } },
  { id: "7d", label: "Últimos 7 dias", range: { from: "2026-10-10", to: "2026-10-16" } },
  { id: "month", label: "Este mês", range: { from: "2026-10-01", to: "2026-10-16" } },
  { id: "prev", label: "Mês passado", range: { from: "2026-09-01", to: "2026-09-30" } },
];

export default function DateRangePickerDemo() {
  const [range, setRange] = useState<DateRange>(presets[2].range);
  return (
    <div className="flex flex-col gap-8">
      <span data-capture-trigger className="contents"><DateRangePicker value={range} onChange={setRange} presets={presets} today={TODAY} defaultValue={presets[2].range} /></span>
      <div>
        <p className="label-micro mb-2">DateRangePanel (para gavetas / celular)</p>
        <div className="w-fit rounded border border-line-1 bg-surface-4">
          <DateRangePanel value={range} onChange={setRange} presets={presets} today={TODAY} />
        </div>
      </div>
    </div>
  );
}
