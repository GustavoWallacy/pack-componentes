import { HelpCircle, Info } from "lucide-react";
import { RichTooltip } from "@/components/tooltip/RichTooltip";

export default function RichTooltipDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10 p-10">
      <span data-capture-hover className="contents">
      <RichTooltip
        icon={Info}
        title="Taxa de conclusão"
        description="Tarefas concluídas divididas por todas as tarefas criadas no período selecionado."
      >
        <button className="rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-1.5 text-sm text-fg-1">
          Taxa de conclusão
        </button>
      </RichTooltip>
      </span>
      <RichTooltip
        title="Sem ícone"
        description="O ícone é opcional; título e descrição bastam."
        side="bottom"
      >
        <button className="rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-1.5 text-sm text-fg-1">
          Embaixo
        </button>
      </RichTooltip>
      <RichTooltip
        icon={HelpCircle}
        title="Ícone de ajuda"
        description="Com tapToToggle, no celular um toque abre e outro fecha."
        tapToToggle
      >
        <button aria-label="Ajuda" className="grid h-7 w-7 place-items-center rounded-full text-fg-3 hover:bg-surface-3">
          <HelpCircle className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </RichTooltip>
    </div>
  );
}
