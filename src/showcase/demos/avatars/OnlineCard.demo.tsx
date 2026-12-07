import { useState } from "react";
import { OnlineCard, type OnlineGroup } from "@/components/avatars/OnlineCard";
import type { PresencePerson } from "@/components/avatars/TeamPresence";

const supportOnly: OnlineGroup[] = [
  { id: "support", label: "Suporte", longLabel: "Equipe de suporte", color: "green", onText: "Recebendo solicitações", offText: "Sem receber solicitações" },
];
const twoGroups: OnlineGroup[] = [
  { id: "support", label: "Suporte", color: "green" },
  { id: "sales", label: "Vendas", color: "blue" },
];

const base: PresencePerson[] = [
  { id: 1, name: "Ana Souza", groups: { support: true }, online: true, isYou: true, role: "Gestora" },
  { id: 2, name: "Bruno Lima", groups: { sales: true }, online: true, busy: true, role: "Atendente" },
  { id: 3, name: "Camila Ferreira", groups: { support: true, sales: true }, online: true, busy: false, role: "Atendente" },
  { id: 4, name: "Diego Martins", groups: {}, online: false, busy: false, role: "Atendente" },
];

export default function OnlineCardDemo() {
  const [self, setSelf] = useState({ groups: { support: true } as Record<string, boolean>, online: true });
  const [team, setTeam] = useState(base);
  const change = (id: number, group: string, on: boolean) =>
    setTeam((ts) =>
      ts.map((p) => {
        if (p.id !== id) return p;
        const groups = { ...p.groups, [group]: on };
        return { ...p, groups, online: Object.values(groups).some(Boolean) };
      }),
    );
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <OnlineCard
        groups={supportOnly}
        self={self}
        onChangeSelf={(g, on) => setSelf({ groups: { ...self.groups, [g]: on }, online: on })}
        footer={{ label: "Abrir escala", onClick: () => {} }}
      />
      <OnlineCard groups={twoGroups} team={team} onChangeMember={change} />
      <OnlineCard
        sections={[
          { id: "a", title: "Região A", groups: twoGroups, team: team.slice(0, 2) },
          { id: "b", title: "Região B", groups: twoGroups, team: team.slice(2) },
        ]}
      />
      <OnlineCard
        readOnlyGroups={[
          { id: "support", label: "Suporte", on: true },
          { id: "sales", label: "Vendas", on: false },
        ]}
      />
      <OnlineCard
        counts={{
          total: 9,
          groups: [
            { id: "support", label: "Suporte", value: 6, color: "green", section: "Região A" },
            { id: "sales", label: "Vendas", value: 3, color: "blue", section: "Região A" },
            { id: "support2", label: "Suporte", value: 4, color: "green", section: "Região B" },
          ],
        }}
        extraControl={<span className="text-sm text-fg-2">Distribuição automática: ligada</span>}
      />
    </div>
  );
}
