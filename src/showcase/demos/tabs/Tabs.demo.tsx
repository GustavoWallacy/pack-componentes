import { useState } from "react";
import { BarChart3, Inbox, List, Settings } from "lucide-react";
import { Tabs } from "@/components/tabs/Tabs";

type View = "overview" | "tasks" | "reports" | "settings";
const options = [
  { id: "overview" as const, label: "Overview", icon: BarChart3 },
  { id: "tasks" as const, label: "Tasks", icon: List, count: "12" },
  { id: "reports" as const, label: "Reports", icon: Inbox },
  { id: "settings" as const, label: "Settings", icon: Settings },
];

export default function TabsDemo() {
  const [view, setView] = useState<View>("overview");
  return (
    <div className="flex flex-col gap-8">
      <Tabs label="Project view" options={options} value={view} onChange={setView} />
      <Tabs label="Small tabs" size="sm" options={options} value={view} onChange={setView} />
      <div className="flex items-start gap-4">
        <Tabs label="Project view (rail)" orientation="vertical" options={options} value={view} onChange={setView} />
        <p className="helper">Vertical rail: icons only, names in tooltips. Active view: {view}.</p>
      </div>
    </div>
  );
}
