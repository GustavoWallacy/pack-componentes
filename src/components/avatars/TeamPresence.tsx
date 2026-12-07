import { useId } from "react";
import { LayoutGroup, MotionConfig, motion } from "framer-motion";
import { AvatarTooltip } from "@/components/tooltip/AvatarTooltip";

export type PresencePerson = {
  id: number;
  name: string;
  photo?: string | null;
  /** Which groups the person is in, by group id. */
  groups: Record<string, boolean>;
  /** In at least one group: the rule comes from whoever builds the list. */
  online: boolean;
  /** Already handling something (only where it applies): small amber dot. */
  busy?: boolean;
  /** The signed-in person: "(you)" in the name and for screen readers. */
  isYou?: boolean;
  /** Second line of the photo tooltip (e.g. "Manager - Senior"). */
  role?: string;
};

/** A group for the photo ring: id, name and color as a CSS variable. */
export type PresenceGroup = { id: string; label: string; color: string };

export type TeamPresenceProps = {
  people: PresencePerson[];
  groups: PresenceGroup[];
  /** Person opened in the detail view (the online card shows their switches). */
  selected?: number | null;
  /** Without it the photo only displays (name in the tooltip), with no click. */
  onSelect?: (id: number | null) => void;
  /** Hide the "Online n" / "Offline n" label: whoever builds it already says what the list is. */
  hideLabel?: boolean;
  /** Photos stacked in a column (e.g. a side column) instead of a row. */
  vertical?: boolean;
  /** Text overrides. */
  labels?: { online?: string; offline?: string; you?: string; busy?: string; onlineIn?: string };
};

const SPRING = { type: "spring", stiffness: 220, damping: 24 } as const;
const GROUP_SPRING = { type: "spring", stiffness: 160, damping: 22 } as const;

const DEFAULT_LABELS = { online: "Online", offline: "Offline", you: "você", busy: "ocupado", onlineIn: "online em" };
type Labels = typeof DEFAULT_LABELS;

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

// Ring = the groups the person is in, as equal slices of each group's color
// (one group: full color; two: half and half). Offline: only the line. The
// color is computed from data, so it goes in `style` (there is no Tailwind
// class for an assembled gradient).
function ringBackground(p: PresencePerson, groups: PresenceGroup[]) {
  const colors = groups.filter((g) => p.groups[g.id]).map((g) => g.color);
  if (colors.length === 0) return undefined;
  if (new Set(colors).size === 1) return colors[0];
  const step = 100 / colors.length;
  return `conic-gradient(${colors.map((c, i) => `${c} ${i * step}% ${(i + 1) * step}%`).join(", ")})`;
}

function Avatar({
  person,
  groups,
  open,
  onClick,
  labels,
}: {
  person: PresencePerson;
  groups: PresenceGroup[];
  open: boolean;
  onClick?: () => void;
  labels: Labels;
}) {
  const inGroups = groups.filter((g) => person.groups[g.id]).map((g) => g.label).join(", ");
  const state = person.online ? `${labels.onlineIn} ${inGroups}${person.busy ? `, ${labels.busy}` : ""}` : labels.offline.toLowerCase();
  const background = ringBackground(person, groups);
  const label = `${person.name}${person.isYou ? ` (${labels.you})` : ""}, ${state}`;
  const cls = `relative flex h-9 w-9 shrink-0 rounded-full p-0.5 focus-visible:shadow-focus focus-visible:outline-none ${background ? "" : "bg-[color:var(--line-2)]"} ${open ? "z-10 shadow-focus" : "hover:z-10"}`;
  const inner = (
    <>
      <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border-2 border-[color:var(--surface-2)] bg-[color-mix(in_srgb,var(--accent-color)_18%,var(--surface-2))] text-2xs font-semibold text-acento-texto">
        {person.photo ? <img src={person.photo} alt="" className="h-full w-full object-cover" /> : initials(person.name)}
      </span>
      {person.online && person.busy && (
        // On the left: the next photo in the group covers the right side of this one.
        <span aria-hidden className="absolute -bottom-0.5 -left-0.5 h-3 w-3 rounded-full border-2 border-[color:var(--surface-2)] bg-warn" />
      )}
    </>
  );
  const animation = {
    layoutId: `presence-${person.id}`,
    initial: false,
    animate: { filter: person.online ? "grayscale(0)" : "grayscale(1)" },
    transition: SPRING,
    style: background ? { background } : undefined,
  } as const;
  // Tooltip: name + role. The groups and "busy" are already in the ring, the
  // dot and the aria-label.
  return (
    <AvatarTooltip name={person.isYou ? `${person.name} (${labels.you})` : person.name} description={person.role}>
      {onClick ? (
        <motion.button type="button" {...animation} onClick={onClick} aria-pressed={open} aria-label={label} className={`${cls} before:absolute before:-inset-0.5 before:content-['']`}>
          {inner}
        </motion.button>
      ) : (
        // Display only: focusable photo (the tooltip opens on focus), no click.
        <motion.span {...animation} role="img" tabIndex={0} aria-label={label} className={cls}>
          {inner}
        </motion.span>
      )}
    </AvatarTooltip>
  );
}

function Cluster({ title, people, labels, ...rest }: TeamPresenceProps & { title: string; labels: Labels }) {
  if (people.length === 0) return null;
  const { onSelect } = rest;
  return (
    <motion.div layout transition={GROUP_SPRING} className="flex flex-col gap-1">
      {!rest.hideLabel && (
        <span className="label-micro px-1">
          {title} <span className="mono">{people.length}</span>
        </span>
      )}
      {/* Smaller overlap than the original (-10px): with initials instead of photos they would be covered. */}
      <div
        className={
          rest.vertical
            ? "flex w-fit flex-col items-center rounded-full bg-surface-3 px-1 py-1.5 [&>*+*]:-mt-1.5"
            : "flex w-fit flex-wrap items-center rounded-full bg-surface-3 px-1.5 py-1 [&>*+*]:-ml-1.5"
        }
      >
        {people.map((p) => (
          <Avatar
            key={p.id}
            person={p}
            groups={rest.groups}
            open={rest.selected === p.id}
            labels={labels}
            onClick={onSelect && (() => onSelect(rest.selected === p.id ? null : p.id))}
          />
        ))}
      </div>
    </motion.div>
  );
}

// Who is online: two groups of photos (online and offline) and a photo moves
// from one group to the other with an animation when the status changes.
// Clicking does not toggle the status: it opens the person (e.g. in the online
// card, where each group has its own switch). The ring shows the groups and
// the amber dot shows who is busy. "Reduce motion" turns the animation off
// (MotionConfig).
export function TeamPresence(props: TeamPresenceProps) {
  const labels: Labels = { ...DEFAULT_LABELS, ...props.labels };
  const online = props.people.filter((p) => p.online);
  const offline = props.people.filter((p) => !p.online);
  // Own group id: the photo's layoutId ("presence-<id>") only applies inside
  // this list. Without it, two lists on screen with the same person would
  // merge into one photo that flies from one list to the other and vanishes.
  const group = useId();
  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id={group}>
        <div className={props.vertical ? "flex flex-col items-center gap-2" : "flex flex-wrap items-end gap-x-4 gap-y-2"}>
          <Cluster {...props} title={labels.online} labels={labels} people={online} />
          <Cluster {...props} title={labels.offline} labels={labels} people={offline} />
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
