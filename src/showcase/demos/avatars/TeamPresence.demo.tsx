import { useState } from "react";
import { TeamPresence, type PresenceGroup, type PresencePerson } from "@/components/avatars/TeamPresence";

const groups: PresenceGroup[] = [
  { id: "support", label: "Suporte", color: "var(--series-2)" },
  { id: "sales", label: "Vendas", color: "var(--series-1)" },
];

const initial: PresencePerson[] = [
  { id: 1, name: "Ana Souza", groups: { support: true }, online: true, role: "Gestora", isYou: true },
  { id: 2, name: "Bruno Lima", groups: { sales: true }, online: true, busy: true, role: "Atendente - Sênior" },
  { id: 3, name: "Camila Ferreira", groups: { support: true, sales: true }, online: true, role: "Atendente" },
  { id: 4, name: "Diego Martins", groups: {}, online: false, role: "Atendente" },
  { id: 5, name: "Elisa Rocha", groups: {}, online: false, role: "Atendente - Júnior" },
];

export default function TeamPresenceDemo() {
  const [selected, setSelected] = useState<number | null>(null);
  const [people, setPeople] = useState(initial);
  const flip = (id: number | null) => {
    setSelected(id);
    if (id === null) return;
    // Clicking also flips online, to show the photo moving between clusters.
    setPeople((ps) => ps.map((p) => (p.id === id ? { ...p, online: !p.online, groups: p.online ? {} : { support: true } } : p)));
  };
  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-2">
        <h3 className="label-micro">Clicável (clique numa foto para alternar o status)</h3>
        <TeamPresence people={people} groups={groups} selected={selected} onSelect={flip} />
      </section>
      <section className="flex flex-col gap-2">
        <h3 className="label-micro">Somente exibição, sem rótulo</h3>
        <TeamPresence people={people} groups={groups} hideLabel />
      </section>
      <section className="flex flex-col gap-2">
        <h3 className="label-micro">Vertical</h3>
        <div className="w-fit">
          <TeamPresence people={people} groups={groups} vertical />
        </div>
      </section>
    </div>
  );
}
