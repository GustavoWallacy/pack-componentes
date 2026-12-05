# Avatars

- **TeamPresence**: who is online. Two clusters of photos (online / offline); a photo animates from one cluster to the other when the status changes. The ring shows which groups the person is in; an amber dot marks who is busy.
- **OnlineCard**: a card built on `TeamPresence` with several layouts: the user's own switch, a team with a detail panel and one switch per group, several sections, read-only groups, or just counts.

## Files to copy

- `TeamPresence.tsx` + `tooltip/AvatarTooltip.tsx`, `tooltip/tooltipStyles.ts`
- `OnlineCard.tsx` + `TeamPresence.tsx`, `cards/Card.tsx`, `switch/Switch.tsx`, `switch/switchColors.ts`, `tooltip/Tooltip.tsx`, `tooltip/TooltipBase.tsx`, `tooltip/tooltipStyles.ts`
- `src/lib/utils.ts` (`cn`, used by the tooltip and switch files)
- `src/tokens/base.css` and `src/theme/tailwind-preset.ts`

## Dependencies

`react`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`, `tailwindcss` (3).

## Usage

```tsx
import { TeamPresence } from "@/components/avatars/TeamPresence";

<TeamPresence
  people={[{ id: 1, name: "Alex Kim", groups: { support: true }, online: true, role: "Manager" }]}
  groups={[{ id: "support", label: "Support", color: "var(--series-2)" }]}
  selected={selectedId}
  onSelect={setSelectedId}
/>;
```

```tsx
import { OnlineCard } from "@/components/avatars/OnlineCard";

<OnlineCard
  groups={[{ id: "support", label: "Support", color: "green" }]}
  team={people}
  onChangeMember={(personId, group, on) => update(personId, group, on)}
/>;
```

## Props

### TeamPresence

| Prop | Type | Notes |
|---|---|---|
| `people` | `PresencePerson[]` | `{ id, name, photo?, groups: Record<groupId, boolean>, online, busy?, isYou?, role? }`. `online` is decided by you. |
| `groups` | `{ id, label, color }[]` | `color` is a CSS color or variable for the ring. |
| `selected` | `number \| null` | Person open in a detail view. |
| `onSelect` | `(id \| null) => void` | Without it, photos are display-only (focusable, tooltip on focus, no click). |
| `hideLabel` | `boolean` | Hides "Online n" / "Offline n". |
| `vertical` | `boolean` | Stack photos in a column. |
| `labels` | `{ online?, offline?, you?, busy?, onlineIn? }` | Text overrides (English defaults). |

### OnlineCard

| Prop | Type | Notes |
|---|---|---|
| `groups` | `OnlineGroup[]` | `{ id, label, longLabel?, color: SwitchColor, onText?, offText? }`; `id` matches `PresencePerson.groups` keys. |
| `self` + `onChangeSelf` | | The user's own switch ("You in <group>"). Shown when exactly one group applies (`selfGroups` filters). |
| `team` | `PresencePerson[]` | Photos + detail panel with one switch per group when `onChangeMember` is given. |
| `sections` | `{ id, title, groups, team }[]` | Instead of `groups` + `team`: one block per section. |
| `readOnlyGroups` | `{ id, label, on }[]` | Locked switches with a padlock. |
| `counts` | `{ total, groups: { id, label, value, color, section? }[] }` | Numbers only, plus optional `extraControl`. |
| `footer` | `{ label, onClick }` | Link at the bottom. |
| `labels` | `Partial<OnlineCardLabels>` | Text overrides (English defaults). |

## Keyboard and accessibility

- Clickable photos are buttons with `aria-pressed` and an `aria-label` such as "Alex Kim (you), online in Support, busy"; display-only photos are `role="img"` with `tabIndex=0` so the tooltip opens on focus.
- Status is never color alone: the ring, the amber dot, the legend and the aria-label all carry it.
- `MotionConfig reducedMotion="user"` turns the move animation off for users who prefer reduced motion.

## Preview

### TeamPresence

![desktop](./media/team-presence-desktop.png)
![mobile](./media/team-presence-mobile.png)

### OnlineCard

![desktop](./media/online-card-desktop.png)
![mobile](./media/online-card-mobile.png)
