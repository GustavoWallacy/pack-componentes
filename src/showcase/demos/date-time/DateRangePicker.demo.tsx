import { useState } from "react";
import { DateRangePicker, DateRangePanel, type DateRange, type DateRangePreset } from "@/components/date-time/DateRangePicker";

const TODAY = "2026-10-16";
const presets: DateRangePreset[] = [
  { id: "today", label: "Today", range: { from: "2026-10-16", to: "2026-10-16" } },
  { id: "7d", label: "Last 7 days", range: { from: "2026-10-10", to: "2026-10-16" } },
  { id: "month", label: "This month", range: { from: "2026-10-01", to: "2026-10-16" } },
  { id: "prev", label: "Last month", range: { from: "2026-09-01", to: "2026-09-30" } },
];

export default function DateRangePickerDemo() {
  const [range, setRange] = useState<DateRange>(presets[2].range);
  return (
    <div className="flex flex-col gap-8">
      <span data-capture-trigger className="contents"><DateRangePicker value={range} onChange={setRange} presets={presets} today={TODAY} defaultValue={presets[2].range} /></span>
      <div>
        <p className="label-micro mb-2">DateRangePanel (for drawers / mobile)</p>
        <div className="w-fit rounded border border-line-1 bg-surface-4">
          <DateRangePanel value={range} onChange={setRange} presets={presets} today={TODAY} />
        </div>
      </div>
    </div>
  );
}
