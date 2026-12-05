import { useState } from "react";
import { ChartTooltip } from "@/components/charts/ChartTooltip";

// ChartTooltip is the `content` of a Recharts <Tooltip>. Here `active` is
// driven by hovering a box, to show how it follows the pointer.
export default function ChartTooltipDemo() {
  const [active, setActive] = useState(false);
  return (
    <div
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      className="flex h-48 items-center justify-center rounded-md border border-dashed border-[color:var(--line-2)] text-sm text-fg-3"
    >
      Move the pointer over this area
      <ChartTooltip
        active={active}
        title="Thu, 10/01"
        lines={[{ label: "Visits", value: "1,284", color: "var(--series-1)", delta: { text: "+84 vs avg", positive: true } }]}
      />
    </div>
  );
}
