import { useState, type ReactNode } from "react";
import { Lock, X } from "lucide-react";
import { Card } from "@/components/cards/Card";
import { COLOR_DOT, COLOR_VAR, type SwitchColor } from "@/components/switch/switchColors";
import { Switch } from "@/components/switch/Switch";
import { Tooltip } from "@/components/tooltip/Tooltip";
import { TeamPresence, type PresencePerson } from "./TeamPresence";

/** A group the card handles: id (the same key used in `PresencePerson.groups`), names and color. */
export type OnlineGroup = {
  id: string;
  label: string;
  /** Name in the detail line and in "You in ..." (e.g. "Support team"); defaults to `label`. */
  longLabel?: string;
  color: SwitchColor;
  /** Sentence under "You in ..." when there is only one group (e.g. "Receiving requests"). */
  onText?: string;
  offText?: string;
};

/** A section of the card: each one with its own groups and a title. Person ids must not repeat across sections. */
export type OnlineSection = { id: string; title: string; groups: OnlineGroup[]; team: PresencePerson[] };

/** A group the person can only see (someone else switches it). */
export type ReadOnlyGroup = { id: string; label: string; on: boolean };

export type OnlineCardLabels = {
  title: string;
  titleWithTeam: string;
  countsTitle: string;
  readOnlyTitle: string;
  readOnlyHint: string;
  readOnlyTooltip: string;
  online: string;
  offline: string;
  free: string;
  busy: string;
  busyDetail: string;
  anyGroup: string;
  you: string;
  youIn: string;
  close: string;
  on: string;
  off: string;
  of: string;
  lockedBy: string;
};

const DEFAULT_LABELS: OnlineCardLabels = {
  title: "Online",
  titleWithTeam: "Online agora",
  countsTitle: "Membros online",
  readOnlyTitle: "Seus grupos",
  readOnlyHint: "Só um gestor pode ligar e desligar os grupos.",
  readOnlyTooltip: "Só um gestor pode alterar isto",
  online: "Online",
  offline: "Offline",
  free: "Disponível",
  busy: "Ocupado",
  busyDetail: "Ocupado · atendendo uma solicitação",
  anyGroup: "Em qualquer grupo",
  you: "você",
  youIn: "Você em",
  close: "Fechar",
  on: "ligado",
  off: "desligado",
  of: "de",
  lockedBy: "Só um gestor pode alterar.",
};

export type OnlineCardProps = {
  /** The groups of the card. */
  groups?: OnlineGroup[];
  /**
   * The user themself, in a switch above everything (a member who only
   * controls their own groups). A manager comes inside `team`, as a photo
   * (`isYou`).
   */
  self?: { groups: Record<string, boolean>; online: boolean };
  /** Which groups the person switches for themself. Default: all. */
  selfGroups?: string[];
  onChangeSelf?: (group: string, on: boolean) => void;
  /** Instead of `self`: the person's groups, display only (someone else switches them). */
  readOnlyGroups?: ReadOnlyGroup[];
  /**
   * Only the numbers: how many members are in each group and the distinct
   * total, without photos or switches. `section` (optional) separates the
   * groups under a title.
   */
  counts?: { total: number; groups: { id: string; label: string; value: number; color: SwitchColor; section?: string }[] };
  /** Only with `counts`: one more control below the numbers, separated by a line. */
  extraControl?: ReactNode;
  /** The photos. */
  team?: PresencePerson[];
  /** Instead of `groups` + `team`: one block of photos per section, with a title. */
  sections?: OnlineSection[];
  /** Without it, a person's detail only shows the state (no switches). */
  onChangeMember?: (id: number, group: string, on: boolean) => void;
  footer?: { label: string; onClick: () => void };
  /** Text overrides. */
  labels?: Partial<OnlineCardLabels>;
  className?: string;
};

const nameOf = (g: OnlineGroup) => g.longLabel ?? g.label;

function Legend({ groups, withBusy, l }: { groups: OnlineGroup[]; withBusy: boolean; l: OnlineCardLabels }) {
  // All groups the same color: a single entry, "In any group".
  const oneColor = new Set(groups.map((g) => g.color)).size === 1;
  const items = [
    ...(oneColor ? [{ label: l.anyGroup, dot: COLOR_DOT[groups[0].color] }] : groups.map((g) => ({ label: g.label, dot: COLOR_DOT[g.color] }))),
    ...(withBusy ? [{ label: l.busy, dot: "bg-warn" }] : []),
  ];
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1">
      {items.map((i) => (
        <span key={i.label} className="flex items-center gap-1.5 text-2xs text-fg-3">
          <span aria-hidden className={`h-2 w-2 rounded-full ${i.dot}`} />
          {i.label}
        </span>
      ))}
    </div>
  );
}

function Detail({
  person,
  groups,
  onClose,
  onChange,
  l,
}: {
  person: PresencePerson;
  groups: OnlineGroup[];
  onClose: () => void;
  onChange?: (group: string, on: boolean) => void;
  l: OnlineCardLabels;
}) {
  const state = !person.online
    ? l.offline
    : person.busy === undefined
      ? l.online
      : person.busy
        ? l.busyDetail
        : l.free;
  return (
    <div className="flex flex-col gap-2 rounded border border-[color:var(--line-1)] bg-surface-2 p-3">
      <div className="flex items-start gap-2">
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="truncate text-sm font-medium text-fg-1">
            {person.name}
            {person.isYou && <span className="font-normal text-fg-3"> ({l.you})</span>}
          </span>
          <span className={`text-xs ${person.online && person.busy ? "text-warn" : "text-fg-3"}`}>{state}</span>
        </div>
        <button
          type="button"
          aria-label={l.close}
          onClick={onClose}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-fg-3 hover:bg-[color:var(--line-1)] hover:text-fg-1 focus-visible:shadow-focus focus-visible:outline-none"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
      {groups.map((g) => (
        <div key={g.id} className="flex min-h-8 items-center justify-between gap-3">
          <span className="text-sm text-fg-2">{nameOf(g)}</span>
          {onChange ? (
            <Switch
              color={g.color}
              checked={person.groups[g.id] === true}
              onChange={(v) => onChange(g.id, v)}
              label={person.isYou ? `${l.you}: ${nameOf(g)}` : `${nameOf(g)} - ${person.name}`}
            />
          ) : (
            <span className="mono text-xs text-fg-2">{person.groups[g.id] ? l.on : l.off}</span>
          )}
        </div>
      ))}
    </div>
  );
}

// "Online" card for a home screen. Variants, by the props you pass:
// - `self` + one group: the user's own switch ("You in <group>");
// - `team` (+ `groups`): the photos in TeamPresence, the user included
//   (`isYou`). Tapping a photo opens the person with one switch per group
//   (when `onChangeMember` exists); the "x of y" counts every photo;
// - `sections`: one block of photos per section, each with its own groups;
// - `readOnlyGroups`: the state of each group in a locked switch with a
//   padlock (someone else switches them);
// - `counts`: just how many members are in each group, with an optional
//   `extraControl` below.
export function OnlineCard({
  groups = [],
  self,
  selfGroups,
  onChangeSelf,
  readOnlyGroups,
  counts,
  extraControl,
  team,
  sections,
  onChangeMember,
  footer,
  labels,
  className = "",
}: OnlineCardProps) {
  const l = { ...DEFAULT_LABELS, ...labels };
  const [open, setOpen] = useState<number | null>(null);
  const blocks: OnlineSection[] = sections ?? (team ? [{ id: "team", title: "", groups, team }] : []);
  const everyone = blocks.flatMap((b) => b.team);
  const mine = selfGroups ? groups.filter((g) => selfGroups.includes(g.id)) : groups;

  const footerLink = footer && (
    <button
      type="button"
      onClick={footer.onClick}
      className="relative w-fit rounded px-1 py-0.5 text-xs text-acento-texto hover:underline focus-visible:shadow-focus focus-visible:outline-none before:absolute before:-inset-y-2.5 before:content-['']"
    >
      {footer.label} →
    </button>
  );

  if (counts) {
    return (
      <Card
        title={l.countsTitle}
        action={<span className="mono text-xs text-fg-2">{counts.total} {l.online.toLowerCase()}</span>}
        className={className}
      >
        <ul className="flex flex-col gap-1">
          {counts.groups.map((g, i) => [
            g.section && g.section !== counts.groups[i - 1]?.section && (
              <li key={`s-${g.section}`} className={`label-micro ${i > 0 ? "pt-2" : ""}`}>
                {g.section}
              </li>
            ),
            <li key={g.id} className="flex min-h-7 items-center justify-between gap-3">
              <span className="flex items-center gap-2 text-sm text-fg-1">
                <span aria-hidden className={`h-2 w-2 rounded-full ${COLOR_DOT[g.color]}`} />
                {g.label}
              </span>
              <span className="mono text-sm text-fg-1">{g.value}</span>
            </li>,
          ])}
        </ul>
        {extraControl && <div className="border-t border-[color:var(--line-0)] pt-3">{extraControl}</div>}
        {footerLink}
      </Card>
    );
  }

  if (readOnlyGroups) {
    const on = readOnlyGroups.filter((g) => g.on).length;
    return (
      <Card
        title={l.readOnlyTitle}
        action={
          <span className="mono text-xs text-fg-2">
            {on} {l.of} {readOnlyGroups.length}
          </span>
        }
        className={className}
      >
        {/* A switch showing each group's state, locked, with a padlock. */}
        <ul className="flex flex-col gap-1">
          {readOnlyGroups.map((g) => (
            <li key={g.id} className="flex min-h-8 items-center justify-between gap-3">
              <span className="text-sm text-fg-1">{g.label}</span>
              <Tooltip text={l.readOnlyTooltip}>
                <span className="flex items-center gap-2">
                  <Lock aria-hidden className="h-3.5 w-3.5 text-fg-3" strokeWidth={1.5} />
                  <Switch
                    color="green"
                    checked={g.on}
                    locked
                    label={`${g.label}: ${g.on ? l.on : l.off}. ${l.lockedBy}`}
                  />
                </span>
              </Tooltip>
            </li>
          ))}
        </ul>
        <p className="text-xs text-fg-3">{l.readOnlyHint}</p>
      </Card>
    );
  }

  return (
    <Card
      title={blocks.length > 0 ? l.titleWithTeam : l.title}
      action={
        blocks.length > 0 && (
          <span className="mono text-xs text-fg-2">
            {everyone.filter((p) => p.online).length} {l.of} {everyone.length}
          </span>
        )
      }
      className={className}
    >
      {/* Member with a single group: "You in <group>" + sentence + switch. */}
      {self && onChangeSelf && mine.length === 1 && (
        <div className="flex items-center gap-3">
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="text-sm font-medium text-fg-1">
              {l.youIn} {nameOf(mine[0])}
            </span>
            {(mine[0].onText || mine[0].offText) && (
              <span className="text-xs text-fg-3">
                {self.groups[mine[0].id] ? mine[0].onText : mine[0].offText}
              </span>
            )}
          </span>
          <Switch
            color={mine[0].color}
            checked={self.groups[mine[0].id] === true}
            onChange={(v) => onChangeSelf(mine[0].id, v)}
            label={`${l.you}: ${nameOf(mine[0])}`}
          />
        </div>
      )}

      {blocks.map((b, i) => {
        const person = b.team.find((p) => p.id === open);
        return (
          <div key={b.id} className={`flex flex-col gap-3 ${i > 0 ? "border-t border-[color:var(--line-0)] pt-3" : ""}`}>
            {b.title && <span className="text-sm font-medium text-fg-1">{b.title}</span>}
            <TeamPresence
              people={b.team}
              groups={b.groups.map((g) => ({ id: g.id, label: g.label, color: COLOR_VAR[g.color] }))}
              selected={open}
              onSelect={setOpen}
            />
            {person && (
              <Detail
                person={person}
                groups={b.groups}
                onClose={() => setOpen(null)}
                onChange={onChangeMember && ((group, v) => onChangeMember(person.id, group, v))}
                l={l}
              />
            )}
            {b.groups.length > 0 && <Legend groups={b.groups} withBusy={b.team.some((p) => p.busy !== undefined)} l={l} />}
          </div>
        );
      })}

      {footerLink}
    </Card>
  );
}
