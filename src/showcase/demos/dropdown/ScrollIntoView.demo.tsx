import { useState } from "react";
import { Button } from "@/components/buttons/Button";
import { Popover } from "@/components/dropdown/Popover";
import { ScrollIntoView } from "@/components/dropdown/ScrollIntoView";

export default function ScrollIntoViewDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="h-48 max-w-sm overflow-y-auto rounded border border-line-1 p-3">
      <p className="helper mb-2">This box scrolls. Open the popover near the bottom: it scrolls itself into view.</p>
      <div className="h-40" />
      <Popover open={open} onClose={() => setOpen(false)} align="left" trigger={<Button variant="secondary" onClick={() => setOpen(!open)}>Open details</Button>}>
        <ScrollIntoView>
          <ul className="w-56 space-y-1 p-3 text-sm text-fg-1">
            <li>Line item one</li>
            <li>Line item two</li>
            <li>Line item three</li>
            <li>Line item four</li>
            <li>Line item five</li>
          </ul>
        </ScrollIntoView>
      </Popover>
      <div className="h-24" />
    </div>
  );
}
