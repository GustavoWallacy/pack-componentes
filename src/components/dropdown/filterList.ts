import type { Selection } from "./FilterSelect";

/**
 * How many values a list filter has applied (badge and button highlight). An
 * opening default value also counts; only "All" (empty) is inactive.
 */
export function selectedCount(s: Selection): number {
  if (s.multiple) return s.value.length;
  return s.value !== null ? 1 : 0;
}

/**
 * Pill material for filter-bar buttons (list, period, toggles): `rounded-full`,
 * so filters stand apart from other controls, which keep the 8px radius.
 * Active = accent; idle = solid (surface + line).
 */
export const filterMaterial = (active: boolean) =>
  `rounded-full border ${
    active
      ? "border-acento bg-acento-soft font-medium text-acento-texto"
      : "border-[color:var(--line-1)] bg-surface-2 text-fg-2 hover:border-[color:var(--line-2)] hover:text-fg-1"
  }`;
