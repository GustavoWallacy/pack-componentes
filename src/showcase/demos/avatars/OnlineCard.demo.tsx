import { useState } from "react";
import { OnlineCard, type OnlineGroup } from "@/components/avatars/OnlineCard";
import type { PresencePerson } from "@/components/avatars/TeamPresence";

const supportOnly: OnlineGroup[] = [
  { id: "support", label: "Support", longLabel: "Support team", color: "green", onText: "Receiving requests", offText: "Not receiving requests" },
];
const twoGroups: OnlineGroup[] = [
  { id: "support", label: "Support", color: "green" },
  { id: "sales", label: "Sales", color: "blue" },
];

const base: PresencePerson[] = [
  { id: 1, name: "Alex Kim", groups: { support: true }, online: true, isYou: true, role: "Manager" },
  { id: 2, name: "Sam Rivera", groups: { sales: true }, online: true, busy: true, role: "Agent" },
  { id: 3, name: "Jordan Lee", groups: { support: true, sales: true }, online: true, busy: false, role: "Agent" },
  { id: 4, name: "Taylor Brooks", groups: {}, online: false, busy: false, role: "Agent" },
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
        footer={{ label: "Open schedule", onClick: () => {} }}
      />
      <OnlineCard groups={twoGroups} team={team} onChangeMember={change} />
      <OnlineCard
        sections={[
          { id: "a", title: "Region A", groups: twoGroups, team: team.slice(0, 2) },
          { id: "b", title: "Region B", groups: twoGroups, team: team.slice(2) },
        ]}
      />
      <OnlineCard
        readOnlyGroups={[
          { id: "support", label: "Support", on: true },
          { id: "sales", label: "Sales", on: false },
        ]}
      />
      <OnlineCard
        counts={{
          total: 9,
          groups: [
            { id: "support", label: "Support", value: 6, color: "green", section: "Region A" },
            { id: "sales", label: "Sales", value: 3, color: "blue", section: "Region A" },
            { id: "support2", label: "Support", value: 4, color: "green", section: "Region B" },
          ],
        }}
        extraControl={<span className="text-sm text-fg-2">Auto-assign: on</span>}
      />
    </div>
  );
}
