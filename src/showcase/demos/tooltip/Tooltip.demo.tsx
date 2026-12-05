import { Tooltip } from "@/components/tooltip/Tooltip";

const btn =
  "rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-1.5 text-sm text-fg-1 hover:bg-surface-3";

export default function TooltipDemo() {
  return (
    <div className="flex flex-col gap-8 p-8">
      <div className="flex flex-wrap items-center justify-center gap-6">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side} text={`Opens to the ${side}`} side={side}>
            <button className={btn} data-capture-hover={side === "top" || undefined}>{side}</button>
          </Tooltip>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-center gap-6">
        <Tooltip text="Download the monthly report as a PDF file">
          <button className={btn}>Long text wraps</button>
        </Tooltip>
        <Tooltip text="">
          <button className={btn}>Empty text: no tooltip</button>
        </Tooltip>
      </div>
      <p className="helper text-center">Hover or focus with the keyboard. On phones: long press.</p>
    </div>
  );
}
