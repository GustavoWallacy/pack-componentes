import type { ReactElement } from "react";
import type { LucideIcon } from "lucide-react";
import { TooltipBase, type TooltipSide } from "./TooltipBase";

export interface RichTooltipProps {
  /** Lucide icon at the left (optional). */
  icon?: LucideIcon;
  title: string;
  description: string;
  side?: TooltipSide;
  /** Phones: one tap opens/closes (help icon). See TooltipBase. */
  tapToToggle?: boolean;
  children: ReactElement;
}

// Rich tooltip: icon + title + explanatory text, no arrow. Use it to explain a
// metric or a rule (e.g. what counts towards "Conversion rate"). Short text -> Tooltip.
export function RichTooltip({ icon: Icon, title, description, side, tapToToggle, children }: RichTooltipProps) {
  return (
    <TooltipBase
      side={side}
      tapToToggle={tapToToggle}
      arrow={false}
      className="px-3 py-3"
      content={
        <span className="flex gap-3">
          {Icon && <Icon aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-fg-3" strokeWidth={1.5} />}
          <span className="flex flex-col gap-1">
            <span className="text-sm font-medium text-fg-1">{title}</span>
            <span className="text-xs text-fg-3">{description}</span>
          </span>
        </span>
      }
    >
      {children}
    </TooltipBase>
  );
}
