import { Tooltip } from "@/components/tooltip/Tooltip";

const btn =
  "rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-1.5 text-sm text-fg-1 hover:bg-surface-3";

const SIDE_PT = { top: "cima", right: "a direita", bottom: "baixo", left: "a esquerda" } as const;
const SIDE_BTN = { top: "Em cima", right: "Direita", bottom: "Embaixo", left: "Esquerda" } as const;

export default function TooltipDemo() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <div className="flex flex-wrap items-center justify-center gap-6">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side} text={`Abre para ${SIDE_PT[side]}`} side={side}>
            <button className={btn} data-capture-hover={side === "top" || undefined}>{SIDE_BTN[side]}</button>
          </Tooltip>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-6">
        <Tooltip text="Baixe o relatório mensal em um arquivo PDF">
          <button className={btn}>Texto longo quebra linha</button>
        </Tooltip>
        <Tooltip text="">
          <button className={btn}>Texto vazio: sem dica</button>
        </Tooltip>
      </div>
      <p className="helper text-center">Passe o mouse ou foque com o teclado. No celular: toque longo.</p>
    </div>
  );
}
