import { useState } from "react";
import { Switch, type SwitchColor } from "@/components/switch/Switch";

const colors: SwitchColor[] = ["accent", "green", "blue", "amber"];
const NAMES: Record<SwitchColor, string> = { accent: "destaque", green: "verde", blue: "azul", amber: "âmbar" };

export default function SwitchDemo() {
  const [on, setOn] = useState<Record<string, boolean>>({ accent: true, green: true, blue: false, amber: true });
  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-wrap items-center gap-6">
        {colors.map((c) => (
          <label key={c} className="flex items-center gap-2 text-sm text-fg-2">
            <Switch checked={on[c]} onChange={(v) => setOn((s) => ({ ...s, [c]: v }))} label={`Interruptor ${NAMES[c]}`} color={c} />
            {NAMES[c]}
          </label>
        ))}
      </section>
      <section className="flex flex-wrap items-center gap-6">
        <label className="flex items-center gap-2 text-sm text-fg-2">
          <Switch checked label="Interruptor desabilitado" onChange={() => {}} disabled />
          desabilitado
        </label>
        <label className="flex items-center gap-2 text-sm text-fg-2">
          <Switch checked label="Interruptor bloqueado" locked />
          bloqueado (o estado continua legível)
        </label>
      </section>
    </div>
  );
}
