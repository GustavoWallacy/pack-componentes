import { Tag } from "lucide-react";
import { Pill, type PillTone } from "@/components/badges/Pill";

const tones: PillTone[] = ["up", "info", "warn", "down", "neutral"];
const NAMES: Record<PillTone, string> = { up: "Concluído", info: "Em andamento", warn: "Atenção", down: "Atrasado", neutral: "Neutro" };

export default function PillDemo() {
  return (
    <div className="flex flex-col gap-4">
      <section className="flex flex-wrap items-center gap-2">
        {tones.map((t) => (
          <Pill key={t} tone={t} dot>
            {NAMES[t]}
          </Pill>
        ))}
      </section>
      <section className="flex flex-wrap items-center gap-2">
        <Pill tone="up">Sem ponto</Pill>
        <Pill tone="info" dot="#8b5cf6">
          Cor de dado
        </Pill>
        <Pill tone="neutral" dot icon={Tag}>
          Com ícone
        </Pill>
        <Pill tone="warn" dot hint="Vence em dois dias">
          Passe o mouse
        </Pill>
      </section>
      <section className="w-40">
        <Pill tone="info" dot shrinks>
          Um rótulo bem longo que encolhe com reticências
        </Pill>
      </section>
    </div>
  );
}
