import { useState } from "react";
import { Switch, type SwitchColor } from "@/components/switch/Switch";

const colors: SwitchColor[] = ["accent", "green", "blue", "amber"];

export default function SwitchDemo() {
  const [on, setOn] = useState<Record<string, boolean>>({ accent: true, green: true, blue: false, amber: true });
  return (
    <div className="flex flex-col gap-5">
      <section className="flex flex-wrap items-center gap-6">
        {colors.map((c) => (
          <label key={c} className="flex items-center gap-2 text-sm text-fg-2">
            <Switch checked={on[c]} onChange={(v) => setOn((s) => ({ ...s, [c]: v }))} label={`${c} switch`} color={c} />
            {c}
          </label>
        ))}
      </section>
      <section className="flex flex-wrap items-center gap-6">
        <label className="flex items-center gap-2 text-sm text-fg-2">
          <Switch checked label="Disabled switch" onChange={() => {}} disabled />
          disabled
        </label>
        <label className="flex items-center gap-2 text-sm text-fg-2">
          <Switch checked label="Locked switch" locked />
          locked (state stays readable)
        </label>
      </section>
    </div>
  );
}
