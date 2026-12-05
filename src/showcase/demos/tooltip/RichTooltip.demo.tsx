import { HelpCircle, Info } from "lucide-react";
import { RichTooltip } from "@/components/tooltip/RichTooltip";

export default function RichTooltipDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-10 p-10">
      <span data-capture-hover className="contents">
      <RichTooltip
        icon={Info}
        title="Completion rate"
        description="Tasks marked as done divided by all tasks created in the selected period."
      >
        <button className="rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-1.5 text-sm text-fg-1">
          Completion rate
        </button>
      </RichTooltip>
      </span>
      <RichTooltip
        title="Without icon"
        description="The icon is optional; title and description are enough."
        side="bottom"
      >
        <button className="rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-1.5 text-sm text-fg-1">
          Bottom
        </button>
      </RichTooltip>
      <RichTooltip
        icon={HelpCircle}
        title="Help icon"
        description="With tapToToggle, on phones one tap opens and another closes."
        tapToToggle
      >
        <button aria-label="Help" className="grid h-7 w-7 place-items-center rounded-full text-fg-3 hover:bg-surface-3">
          <HelpCircle className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </RichTooltip>
    </div>
  );
}
