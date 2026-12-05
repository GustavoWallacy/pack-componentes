import { useMemo } from "react";
import { createPortal } from "react-dom";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

export type HaloAlertProps = {
  title: string;
  text: string;
  icon: LucideIcon;
};

// Critical alert in the center of the screen, based on the "Halo Notification"
// idea (21st.dev, @cult-ui): color blobs drifting under the border, a glow
// running around it and the text appearing letter by letter. Unlike the
// original, the glow always runs (a wall display has no mouse) and the colors
// come from the theme tokens (state red + series amber). It does not block
// the screen (the veil lets clicks through) and does not close on its own:
// whoever shows it decides how long it stays. "Reduce motion" turns the
// animations off.

// z-[45]: above a sidebar (z-40) and below z-50 tools.
const VEIL =
  "pointer-events-none fixed inset-0 z-[45] flex items-center justify-center p-4 bg-[color-mix(in_srgb,var(--surface-0)_55%,transparent)] backdrop-blur-sm";
const INNER_RADIUS = "rounded-[calc(var(--radius-4)-1px)]";
const LETTER = { duration: 0.16, interval: 0.018 };

/** Text that appears letter by letter. */
function LetterByLetter({ text, delay = 0, className }: { text: string; delay?: number; className: string }) {
  const reduce = useReducedMotion() ?? false;
  const letters = useMemo(() => Array.from(text), [text]);
  if (reduce) return <p className={className}>{text}</p>;
  return (
    <motion.p
      className={className}
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { delayChildren: delay, staggerChildren: LETTER.interval } } }}
    >
      {/* Screen readers read the whole sentence; the animated letters are hidden from them. */}
      <span className="sr-only">{text}</span>
      {letters.map((l, i) => (
        <motion.span
          key={i}
          aria-hidden
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
          transition={{ duration: LETTER.duration, ease: "easeOut" }}
        >
          {l}
        </motion.span>
      ))}
    </motion.p>
  );
}

/** Color blobs that drift under the border. */
function Blobs() {
  const reduce = useReducedMotion() ?? false;
  const blob = (left: string[], duration: number) => ({
    animate: { left },
    transition: { duration: reduce ? 0.01 : duration, repeat: reduce ? 0 : Infinity, ease: "easeInOut" as const },
  });
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${INNER_RADIUS}`}>
      <div className="absolute inset-x-0 bottom-0 h-[58%] opacity-90">
        <motion.div
          {...blob(["-5%", "75%", "-5%"], 6)}
          className="absolute -bottom-10 h-32 w-[22rem] blur-2xl bg-[linear-gradient(90deg,color-mix(in_srgb,var(--semantic-down)_70%,var(--surface-0)),var(--semantic-down),var(--series-4),color-mix(in_srgb,var(--semantic-down)_80%,var(--surface-0)))]"
        />
        <motion.div
          {...blob(["65%", "10%", "65%"], 5)}
          className="absolute -bottom-7 h-24 w-52 blur-2xl bg-[linear-gradient(90deg,color-mix(in_srgb,var(--series-4)_70%,var(--fg-1)),color-mix(in_srgb,var(--semantic-down)_60%,var(--fg-1)),var(--series-4))]"
        />
        <motion.div
          {...blob(["25%", "55%", "25%"], 4)}
          className="absolute -bottom-5 h-20 w-44 blur-xl bg-[linear-gradient(90deg,color-mix(in_srgb,var(--semantic-down)_55%,var(--surface-0)),var(--semantic-down))]"
        />
      </div>
    </div>
  );
}

/** The glow that runs along the border: the mask leaves only the border ring. */
function BorderTrail() {
  const reduce = useReducedMotion() ?? false;
  if (reduce) return null;
  const lap = { animate: { offsetDistance: ["0%", "100%"] }, transition: { duration: 5.25, repeat: Infinity, ease: "linear" as const } };
  const path = "absolute h-8 w-[11.5rem] [offset-path:rect(0_auto_auto_0_round_16px)]";
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-[inherit] border border-transparent [mask-clip:padding-box,border-box] [mask-composite:intersect] [mask-image:linear-gradient(transparent,transparent),linear-gradient(white,white)]"
    >
      <motion.div {...lap} className={`${path} blur-md`}>
        <div className="h-full w-full rounded-full bg-[linear-gradient(90deg,transparent_0%,color-mix(in_srgb,var(--semantic-down)_40%,transparent)_24%,color-mix(in_srgb,var(--series-4)_52%,transparent)_50%,color-mix(in_srgb,var(--semantic-down)_44%,transparent)_76%,transparent_100%)]" />
      </motion.div>
      <motion.div {...lap} className={`${path} blur-sm`}>
        <div className="h-full w-full rounded-full bg-[linear-gradient(90deg,transparent_0%,color-mix(in_srgb,var(--semantic-down)_75%,transparent)_20%,color-mix(in_srgb,var(--series-4)_90%,transparent)_50%,color-mix(in_srgb,var(--semantic-down)_82%,transparent)_80%,transparent_100%)]" />
      </motion.div>
    </div>
  );
}

export function HaloAlert({ title, text, icon: Icon }: HaloAlertProps) {
  return createPortal(
    <div className={VEIL}>
      <motion.div
        role="alert"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="relative w-[min(28rem,100%)] rounded-lg p-px"
      >
        <Blobs />
        <div
          className={`relative flex gap-3 border border-[color:var(--line-2)] bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--surface-1)_88%,transparent),color-mix(in_srgb,var(--surface-1)_74%,transparent))] p-5 shadow-lg backdrop-blur-xl ${INNER_RADIUS}`}
        >
          <Icon aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-down" strokeWidth={1.5} />
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <LetterByLetter text={title} className="font-display text-lg font-semibold text-fg-1" />
            <LetterByLetter text={text} delay={0.12} className="text-sm text-fg-2" />
          </div>
        </div>
        <div className={`pointer-events-none absolute inset-0 ${INNER_RADIUS}`}>
          <BorderTrail />
        </div>
      </motion.div>
    </div>,
    document.body,
  );
}
