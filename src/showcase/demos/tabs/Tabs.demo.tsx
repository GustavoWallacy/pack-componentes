import { useState } from "react";
import { BarChart3, Inbox, List, Settings } from "lucide-react";
import { Tabs } from "@/components/tabs/Tabs";

type View = "overview" | "tasks" | "reports" | "settings";
const options = [
  { id: "overview" as const, label: "Visão geral", icon: BarChart3 },
  { id: "tasks" as const, label: "Tarefas", icon: List, count: "12" },
  { id: "reports" as const, label: "Relatórios", icon: Inbox },
  { id: "settings" as const, label: "Configurações", icon: Settings },
];

export default function TabsDemo() {
  const [view, setView] = useState<View>("overview");
  return (
    <div className="flex flex-col gap-8">
      <Tabs label="Visão do projeto" options={options} value={view} onChange={setView} />
      <Tabs label="Abas pequenas" size="sm" options={options} value={view} onChange={setView} />
      <div className="flex items-start gap-4">
        <Tabs label="Visão do projeto (barra lateral)" orientation="vertical" side="left" options={options} value={view} onChange={setView} />
        <p className="helper">Barra vertical: só ícones, nomes na dica. Visão ativa: {view}.</p>
      </div>
    </div>
  );
}
