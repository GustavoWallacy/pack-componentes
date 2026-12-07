import { useState } from "react";
import { Eye, Folder } from "lucide-react";
import { FilterBar, type FilterBarItem } from "@/components/filters/FilterBar";
import type { DateRange } from "@/components/date-time/dateRange";

const TODAY = "2026-12-05";
const DEFAULT_RANGE: DateRange = { from: "2026-12-01", to: "2026-12-05" };
const PRESETS = [
  { id: "today", label: "Hoje", range: { from: TODAY, to: TODAY } },
  { id: "month", label: "Este mês", range: DEFAULT_RANGE },
  { id: "last30", label: "Últimos 30 dias", range: { from: "2026-11-06", to: TODAY } },
];

const STATUSES = ["Planejado", "Em andamento", "Bloqueado", "Concluído"].map((s) => ({ value: s, label: s }));
const PROJECTS = ["Redesenho do site", "Aplicativo móvel", "Nova cobrança", "Integração de clientes", "Portal de documentos", "Análises", "Central de suporte"].map(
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
    { type: "list", id: "projects", label: "Projetos", icon: Folder, options: PROJECTS, multiple: true, value: projects, onChange: setProjects },
    { type: "toggle", id: "mine", label: "Só os meus", icon: Eye, value: mine, onChange: setMine, tooltip: "Mostra só os itens atribuídos a mim" },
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
      <p className="helper">Estreite a janela abaixo de 950px: a barra vira um botão "Filtros" com uma folha na base da tela.</p>
    </div>
  );
}
