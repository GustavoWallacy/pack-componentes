import { useState } from "react";
import { TeamPresence, type PresenceGroup, type PresencePerson } from "@/components/avatars/TeamPresence";

const groups: PresenceGroup[] = [
  { id: "support", label: "Support", color: "var(--series-2)" },
  { id: "sales", label: "Sales", color: "var(--series-1)" },
];

const initial: PresencePerson[] = [
  { id: 1, name: "Alex Kim", groups: { support: true }, online: true, role: "Manager", isYou: true },
  { id: 2, name: "Sam Rivera", groups: { sales: true }, online: true, busy: true, role: "Agent - Senior" },
  { id: 3, name: "Jordan Lee", groups: { support: true, sales: true }, online: true, role: "Agent" },
  { id: 4, name: "Taylor Brooks", groups: {}, online: false, role: "Agent" },
  { id: 5, name: "Morgan Diaz", groups: {}, online: false, role: "Agent - Junior" },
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
        <h3 className="label-micro">Clickable (click a photo to flip its status)</h3>
        <TeamPresence people={people} groups={groups} selected={selected} onSelect={flip} />
      </section>
      <section className="flex flex-col gap-2">
        <h3 className="label-micro">Display only, no label</h3>
        <TeamPresence people={people} groups={groups} hideLabel />
      </section>
      <section className="flex flex-col gap-2">
        <h3 className="label-micro">Vertical</h3>
        <TeamPresence people={people} groups={groups} vertical />
      </section>
    </div>
  );
}
