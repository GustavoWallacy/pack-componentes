import { Tag } from "lucide-react";
import { Pill, type PillTone } from "@/components/badges/Pill";

const tones: PillTone[] = ["up", "info", "warn", "down", "neutral"];

export default function PillDemo() {
  return (
    <div className="flex flex-col gap-4">
      <section className="flex flex-wrap items-center gap-2">
        {tones.map((t) => (
          <Pill key={t} tone={t} dot>
            {t}
          </Pill>
        ))}
      </section>
      <section className="flex flex-wrap items-center gap-2">
        <Pill tone="up">No dot</Pill>
        <Pill tone="info" dot="#8b5cf6">
          Data color
        </Pill>
        <Pill tone="neutral" dot icon={Tag}>
          With icon
        </Pill>
        <Pill tone="warn" dot hint="Due in two days">
          Hover me
        </Pill>
      </section>
      <section className="w-40">
        <Pill tone="info" dot shrinks>
          A very long label that shrinks with an ellipsis
        </Pill>
      </section>
    </div>
  );
}
