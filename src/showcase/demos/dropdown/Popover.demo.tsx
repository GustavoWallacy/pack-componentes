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
        trigger={<span data-capture-trigger className="contents"><Button variant="secondary" onClick={() => setLeft(!left)}>Alinhar à esquerda</Button></span>}
      >
        <div className="w-60 p-3 text-sm text-fg-1">
          <p className="font-medium">Nota rápida</p>
          <p className="helper mt-1">Fecha ao clicar fora ou com Esc.</p>
        </div>
      </Popover>
      <Popover
        open={right}
        onClose={() => setRight(false)}
        align="right"
        trigger={<Button variant="secondary" onClick={() => setRight(!right)}>Alinhar à direita</Button>}
      >
        <div className="w-60 p-3 text-sm text-fg-1">
          <p className="font-medium">Inverte quando precisa</p>
          <p className="helper mt-1">Perto da borda, ele inverte uma vez para o outro lado.</p>
        </div>
      </Popover>
    </div>
  );
}
