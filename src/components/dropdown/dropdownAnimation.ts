import { useReducedMotion, type MotionProps } from "framer-motion";

// Default dropdown animation: the box appears sliding down and growing from its
// trigger, the chevron rotates and the options enter in a cascade. Kept short
// on purpose: the box slides 6px, an option slides 6px and the cascade stops at
// the 8th item, so long lists do not make the last entry arrive seconds late.
// With "reduce motion" enabled in the OS it only fades.
// Used by: Popover, FilterSelectPanel (FilterSelect, Select) and any menu you build.
// The chevron is CSS: `transition-transform duration-200 ease-ds` + `rotate-180`.

const CASCADE_UNTIL = 8;
const CASCADE_STEP_S = 0.025;

const BOX: MotionProps = {
  initial: { opacity: 0, y: -6, scale: 0.97 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -6, scale: 0.97 },
  transition: { duration: 0.18, ease: "easeOut" },
};

const BOX_REDUCED: MotionProps = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.12 },
};

const cascadingOption = (i: number): MotionProps => ({
  initial: { opacity: 0, x: -6 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.16, ease: "easeOut", delay: Math.min(i, CASCADE_UNTIL - 1) * CASCADE_STEP_S },
});

/** Motion props for the box and for the i-th option (spread them on a `motion.*`). */
export function useDropdownAnimation() {
  const reduce = useReducedMotion();
  return {
    box: reduce ? BOX_REDUCED : BOX,
    option: (i: number): MotionProps => (reduce ? {} : cascadingOption(i)),
  };
}
