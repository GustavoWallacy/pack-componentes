import { useState } from "react";
import { Button } from "@/components/buttons/Button";
import { Popover } from "@/components/dropdown/Popover";

export default function PopoverDemo() {
  const [left, setLeft] = useState(false);
  const [right, setRight] = useState(false);
  return (
    <div className="flex justify-between gap-6">
      <Popover
        open={left}
        onClose={() => setLeft(false)}
        align="left"
        trigger={<span data-capture-trigger className="contents"><Button variant="secondary" onClick={() => setLeft(!left)}>Align left</Button></span>}
      >
        <div className="w-60 p-3 text-sm text-fg-1">
          <p className="font-medium">Quick note</p>
          <p className="helper mt-1">Closes on outside click or Esc.</p>
        </div>
      </Popover>
      <Popover
        open={right}
        onClose={() => setRight(false)}
        align="right"
        trigger={<Button variant="secondary" onClick={() => setRight(!right)}>Align right</Button>}
      >
        <div className="w-60 p-3 text-sm text-fg-1">
          <p className="font-medium">Flips when needed</p>
          <p className="helper mt-1">Near the edge it flips once to the other side.</p>
        </div>
      </Popover>
    </div>
  );
}
