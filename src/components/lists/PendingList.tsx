import { useState } from "react";
import { AlertCircle, CheckCircle2, ChevronDown, Circle, type LucideIcon } from "lucide-react";

export type PendingStatus = "pending" | "attention" | "done";

export type PendingItem = {
  id: string;
  title: string;
  detail?: string;
  /** Right corner, in mono (e.g. "2:00 PM", "6 days"). */
  meta?: string;
  status: PendingStatus;
  onClick?: () => void;
};

export type PendingGroup = {
  id: string;
  title: string;
  icon: LucideIcon;
  /** E.g. "3" or "3/5". */
  count: string;
  /** Group with something that needs action: count in amber. */
  attention?: boolean;
  items: PendingItem[];
  empty?: string;
  footer?: { label: string; onClick: () => void };
};

export type PendingListProps = {
  total: number;
  groups: PendingGroup[];
  /** Heading of the card. */
  title?: string;
  /** localStorage key where the open/closed state is remembered. */
  storageKey?: string;
  className?: string;
};

/** Saved state: ids of the open groups and, on mobile, whether the card is open. */
type PendingState = { open: string[]; mobileOpen: boolean };

const DEFAULT_STATE: PendingState = { open: [], mobileOpen: false };
const MAX_GROUPS = 30;
const MAX_ID = 64;

/** Sanitizes the saved state: anything strange goes back to the default (all collapsed). */
function parseState(saved: unknown): PendingState {
  let value = saved;
  if (typeof value === "string") {
    try {
      value = JSON.parse(value);
    } catch {
      return { ...DEFAULT_STATE, open: [] };
    }
  }
  if (!value || typeof value !== "object" || Array.isArray(value)) return { ...DEFAULT_STATE, open: [] };
  const o = value as Record<string, unknown>;
  const ids = Array.isArray(o.open)
    ? o.open.filter((x): x is string => typeof x === "string" && x.length > 0 && x.length <= MAX_ID)
    : [];
  return { open: [...new Set(ids)].slice(0, MAX_GROUPS), mobileOpen: o.mobileOpen === true };
}

const toggleGroup = (state: PendingState, id: string): PendingState => {
  const open = state.open.includes(id) ? state.open.filter((x) => x !== id) : [...state.open, id];
  return { ...state, open: open.slice(-MAX_GROUPS) };
};

const STATUS_ICON: Record<PendingStatus, { Icon: LucideIcon; color: string }> = {
  pending: { Icon: Circle, color: "text-fg-3" },
  attention: { Icon: AlertCircle, color: "text-warn" },
  done: { Icon: CheckCircle2, color: "text-up" },
};

function Item({ item }: { item: PendingItem }) {
  const { Icon, color } = STATUS_ICON[item.status];
  const done = item.status === "done";
  const content = (
    <>
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${color}`} strokeWidth={1.5} />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className={`truncate text-sm ${done ? "text-fg-3 line-through" : "text-fg-1"}`}>{item.title}</span>
        {item.detail && <span className="truncate text-xs text-fg-3">{item.detail}</span>}
      </span>
      {item.meta && <span className="mono shrink-0 pt-0.5 text-xs text-fg-2">{item.meta}</span>}
    </>
  );
  const base = "flex w-full items-start gap-2.5 rounded px-2 py-1.5 text-left max-[949px]:py-2.5";
  return item.onClick ? (
    <button
      type="button"
      onClick={item.onClick}
      className={`${base} transition-colors duration-120 ease-ds hover:bg-[color:var(--line-1)] focus-visible:shadow-focus focus-visible:outline-none`}
    >
      {content}
    </button>
  ) : (
    <div className={base}>{content}</div>
  );
}

function Group({ group, open, onToggle }: { group: PendingGroup; open: boolean; onToggle: () => void }) {
  const Icon = group.icon;
  return (
    <div className="flex flex-col border-t border-[color:var(--line-0)] pt-2 first:border-t-0 first:pt-0">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-center gap-2 rounded px-2 py-1.5 text-left transition-colors duration-120 ease-ds hover:bg-[color:var(--line-1)] focus-visible:shadow-focus focus-visible:outline-none max-[949px]:py-2.5"
      >
        <Icon className="h-4 w-4 shrink-0 text-fg-2" strokeWidth={1.5} />
        <span className="flex-1 truncate text-sm font-medium text-fg-1">{group.title}</span>
        <span className={`mono text-xs ${group.attention ? "text-warn" : "text-fg-3"}`}>{group.count}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-fg-3 transition-transform duration-200 ${open ? "" : "-rotate-90"}`}
          strokeWidth={1.5}
        />
      </button>
      {open && (
        <div className="flex flex-col pb-1 pl-4">
          {group.items.length > 0 ? (
            group.items.map((item) => <Item key={item.id} item={item} />)
          ) : (
            <span className="helper px-2 py-1.5">{group.empty ?? "Nada pendente."}</span>
          )}
          {group.footer && (
            <button
              type="button"
              onClick={group.footer.onClick}
              className="mt-0.5 w-fit rounded px-2 py-1 text-xs text-acento-texto hover:underline focus-visible:shadow-focus focus-visible:outline-none"
            >
              {group.footer.label} →
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// Column of pending items: collapsible groups, a count in the header and a
// status icon per item. On mobile (<950px) the column becomes a collapsed card
// ("Pending 8 >") that opens with a tap. Groups start collapsed and the device
// remembers the last state (open groups and the mobile card) in localStorage.
export function PendingList({ total, groups, title = "Pendências", storageKey = "pending-list:state", className = "" }: PendingListProps) {
  const [state, setState] = useState<PendingState>(() => readState(storageKey));
  const change = (next: PendingState) => {
    setState(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      /* storage blocked: keeps only in memory */
    }
  };
  const mobileOpen = state.mobileOpen;
  return (
    <section
      className={`flex min-w-0 flex-col gap-3 rounded-md border border-[color:var(--glass-border)] bg-glass p-card shadow-glass [backdrop-filter:var(--glass-blur)] ${className}`}
    >
      <button
        type="button"
        aria-expanded={mobileOpen}
        onClick={() => change({ ...state, mobileOpen: !state.mobileOpen })}
        className="flex items-center gap-2 text-left min-[950px]:pointer-events-none max-[949px]:min-h-10"
      >
        <h2 className="label-micro flex-1">{title}</h2>
        <span
          className={`mono rounded-full px-2 text-xs leading-5 ${total > 0 ? "bg-[color-mix(in_srgb,var(--semantic-warn)_15%,transparent)] text-warn" : "bg-surface-3 text-fg-3"}`}
        >
          {total}
        </span>
        <ChevronDown
          className={`h-4 w-4 text-fg-3 transition-transform duration-200 min-[950px]:hidden ${mobileOpen ? "" : "-rotate-90"}`}
          strokeWidth={1.5}
        />
      </button>
      <div className={`flex flex-col gap-2 ${mobileOpen ? "" : "max-[949px]:hidden"}`}>
        {groups.map((g) => (
          <Group key={g.id} group={g} open={state.open.includes(g.id)} onToggle={() => change(toggleGroup(state, g.id))} />
        ))}
      </div>
    </section>
  );
}

function readState(key: string): PendingState {
  try {
    return parseState(localStorage.getItem(key));
  } catch {
    return parseState(null);
  }
}
