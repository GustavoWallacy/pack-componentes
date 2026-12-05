import { useState } from "react";
import { Eye, Folder } from "lucide-react";
import { FilterBar, type FilterBarItem } from "@/components/filters/FilterBar";
import type { DateRange } from "@/components/date-time/dateRange";

const TODAY = "2026-12-05";
const DEFAULT_RANGE: DateRange = { from: "2026-12-01", to: "2026-12-05" };
const PRESETS = [
  { id: "today", label: "Today", range: { from: TODAY, to: TODAY } },
  { id: "month", label: "This month", range: DEFAULT_RANGE },
  { id: "last30", label: "Last 30 days", range: { from: "2026-11-06", to: TODAY } },
];

const STATUSES = ["Planned", "In progress", "Blocked", "Done"].map((s) => ({ value: s, label: s }));
const PROJECTS = ["Website redesign", "Mobile app", "Billing revamp", "Onboarding", "Docs portal", "Analytics", "Support hub"].map(
  (p) => ({ value: p, label: p }),
);

export default function FilterBarDemo() {
  const [range, setRange] = useState<DateRange>(DEFAULT_RANGE);
  const [status, setStatus] = useState<string | null>(null);
  const [projects, setProjects] = useState<string[]>([]);
  const [mine, setMine] = useState(false);

  const filters: FilterBarItem[] = [
    { type: "dateRange", id: "range", value: range, onChange: setRange, presets: PRESETS, defaultValue: DEFAULT_RANGE, today: TODAY },
    { type: "list", id: "status", label: "Status", options: STATUSES, value: status, onChange: setStatus },
    { type: "list", id: "projects", label: "Projects", icon: Folder, options: PROJECTS, multiple: true, value: projects, onChange: setProjects },
    { type: "toggle", id: "mine", label: "Only mine", icon: Eye, value: mine, onChange: setMine, tooltip: "Show only items assigned to me" },
  ];

  const reset = () => {
    setRange(DEFAULT_RANGE);
    setStatus(null);
    setProjects([]);
    setMine(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <FilterBar filters={filters} onReset={reset} />
      <pre className="mono rounded-md border border-[color:var(--line-1)] bg-surface-2 p-3 text-xs text-fg-2">
        {JSON.stringify({ range, status, projects, mine }, null, 2)}
      </pre>
      <p className="helper">Narrow the window below 950px: the bar becomes a "Filters" button with a bottom sheet.</p>
    </div>
  );
}
