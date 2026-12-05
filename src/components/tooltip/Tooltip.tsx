import type { ReactElement, ReactNode } from "react";
import { TooltipBase, type TooltipSide } from "./TooltipBase";

export interface TooltipProps {
  /** The tooltip text. Empty = no tooltip (the trigger renders alone). */
  text: ReactNode;
  side?: TooltipSide;
  /** A single element (button, span...): it is the trigger. */
  children: ReactElement;
}

// Short tooltip: rounded bubble with an arrow pointing at the trigger, short
// fade + zoom entrance. Use it instead of the browser's native `title`
// (truncated names, icon buttons, chips, pills). Explanation with a title ->
// RichTooltip; chart -> ChartTooltip; person photo -> AvatarTooltip.
export function Tooltip({ text, side, children }: TooltipProps) {
  if (text === undefined || text === null || text === "") return children;
  return (
    <TooltipBase content={text} side={side} className="px-3 py-1.5">
      {children}
    </TooltipBase>
  );
}
