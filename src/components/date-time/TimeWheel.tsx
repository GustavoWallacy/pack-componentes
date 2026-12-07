import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import {
  animate, motion, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform,
  type AnimationPlaybackControls, type MotionValue,
} from "framer-motion";
import { snapToGrid, type TimeGrid } from "./time";

// iPhone-style time wheel, 24 h (hour 00-23 and minute 00-59, both wrapping
// around). Based on the "Wheel Picker" from kokonutui (MIT), adapted to the
// pack tokens (selection band in line-1, text fg-3 -> fg-1 when crossing the
// band), focus ring and framer-motion. Drag, fling, mouse wheel and arrow
// keys. `grid` limits the allowed hours and minutes; an incomplete column does
// not wrap: it stops at the ends, with resistance when pulled past them.
// The 3D transform changes every frame, so it goes in `style` (the only way
// with a motion value), as in the original component.

type Option = { value: string; label: string };
type Column = { id: "h" | "m"; label: string; options: Option[]; wraps: boolean };

const two = (n: number) => String(n).padStart(2, "0");
const ALL: TimeGrid = { hours: Array.from({ length: 24 }, (_, i) => i), minutes: Array.from({ length: 60 }, (_, i) => i) };
const optionsOf = (ns: readonly number[]) => [...ns].sort((a, b) => a - b).map((n) => ({ value: two(n), label: two(n) }));
function columnsOf(grid: TimeGrid): Column[] {
  return [
    { id: "h", label: "Hora", options: optionsOf(grid.hours), wraps: grid.hours.length === 24 },
    { id: "m", label: "Minuto", options: optionsOf(grid.minutes), wraps: grid.minutes.length === 60 },
  ];
}

const ITEM_HEIGHT = 36;
const ITEM_ANGLE = 20;
const RADIUS = Math.round((ITEM_HEIGHT / 2 / Math.tan((ITEM_ANGLE / 2) * (Math.PI / 180))) * 100) / 100;
const WINDOW = Math.ceil(90 / ITEM_ANGLE);
const VIEW_HEIGHT = Math.round(RADIUS * 2) + ITEM_HEIGHT / 2;
const VELOCITY_WINDOW_MS = 80;
const TAP_SLOP = 4;
const GLIDE = 0.32;
/** Column that does not wrap: how many rows can be pulled past the end. */
const MAX_OVERSHOOT = 1.2;

const mod = (n: number, m: number) => ((n % m) + m) % m;
const dampen = (d: number, max: number) => max * (1 - Math.exp(-d / max));

function vibrate() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) navigator.vibrate(1);
}

export type TimeWheelProps = {
  /** "HH:mm"; with no value, the wheel opens on the first time of the grid. */
  value: string | null;
  /** Each time a column settles on a new option. */
  onChange: (hhmm: string) => void;
  /** Hours and minutes the wheel shows; without it, the whole day minute by minute. */
  grid?: TimeGrid;
  /** Accessible name of the wheel group. */
  label?: string;
};

export function TimeWheel({ value, onChange, grid = ALL, label = "Horário" }: TimeWheelProps) {
  const columns = columnsOf(grid);
  // Value outside the grid: the wheel shows the nearest allowed time.
  const onGrid = (value && snapToGrid(value, grid)) ?? `${columns[0].options[0].value}:${columns[1].options[0].value}`;
  const [h, m] = onGrid.split(":");
  const selected = { h, m };
  return (
    <div role="group" aria-label={label} className="relative flex select-none justify-center gap-1 px-3 py-2">
      <div aria-hidden className="pointer-events-none absolute inset-x-2 top-1/2 h-9 -translate-y-1/2 rounded bg-[color:var(--line-1)]" />
      <span aria-hidden className="mono pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-fg-3">:</span>
      {columns.map((c) => (
        <WheelColumn
          key={c.id}
          column={c}
          selected={selected[c.id]}
          onPick={(v) => onChange(c.id === "h" ? `${v}:${selected.m}` : `${selected.h}:${v}`)}
        />
      ))}
    </div>
  );
}

function WheelColumn({ column, selected, onPick }: { column: Column; selected: string; onPick: (v: string) => void }) {
  const { options, wraps } = column;
  const total = options.length;
  const index = Math.max(options.findIndex((o) => o.value === selected), 0);
  const reduceMotion = useReducedMotion();

  // Position on the wheel in rows, unbounded (the wheel wraps); the option is position mod total.
  const position = useMotionValue(index);
  const [center, setCenter] = useState(index);
  const animation = useRef<AnimationPlaybackControls | null>(null);
  const pointerType = useRef("mouse");
  const drag = useRef<{ id: number; y0: number; p0: number; moved: boolean; samples: { t: number; v: number }[] } | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  const drum = useTransform(position, (p) => `translateZ(${-RADIUS}px) rotateX(${p * ITEM_ANGLE}deg)`);
  const optionAt = (i: number) => options[mod(i, total)];

  useMotionValueEvent(position, "change", (p) => {
    const r = Math.round(p);
    if (r !== center) {
      setCenter(r);
      if (pointerType.current === "touch") vibrate();
    }
  });

  // Follows a selection that changes from outside (typed in the field).
  useEffect(() => {
    if (drag.current || animation.current) return;
    const current = mod(Math.round(position.get()), total);
    if (current === index) return;
    let delta = index - current;
    if (wraps && Math.abs(delta) > total / 2) delta -= Math.sign(delta) * total;
    position.jump(Math.round(position.get()) + delta);
  }, [index, total, wraps, position]);

  useEffect(() => () => animation.current?.stop(), []);

  const settle = () => {
    animation.current = null;
    onPick(optionAt(Math.round(position.get())).value);
  };

  const clamp = (i: number) => (wraps ? i : Math.min(Math.max(i, 0), total - 1));
  // Past the end (non-wrapping column) the wheel follows the finger less and less and springs back on release.
  const withResistance = (raw: number) => {
    if (wraps) return raw;
    if (raw < 0) return -dampen(-raw, MAX_OVERSHOOT);
    if (raw > total - 1) return total - 1 + dampen(raw - (total - 1), MAX_OVERSHOOT);
    return raw;
  };

  const goTo = (target: number) => {
    animation.current?.stop();
    animation.current = null;
    if (reduceMotion) {
      position.jump(target);
      return settle();
    }
    animation.current = animate(position, target, { type: "spring", duration: 0.4, bounce: 0.15, restDelta: 0.001, onComplete: settle });
  };

  const onPressDown = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current || (e.pointerType === "mouse" && e.button !== 0)) return;
    animation.current?.stop();
    animation.current = null;
    pointerType.current = e.pointerType;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, y0: e.clientY, p0: position.get(), moved: false, samples: [{ t: e.timeStamp, v: position.get() }] };
  };

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dy = e.clientY - d.y0;
    if (!d.moved && Math.abs(dy) < TAP_SLOP) return;
    d.moved = true;
    const raw = d.p0 - dy / ITEM_HEIGHT;
    position.set(withResistance(raw));
    d.samples.push({ t: e.timeStamp, v: raw });
    while (d.samples.length > 2 && e.timeStamp - d.samples[0].t > VELOCITY_WINDOW_MS) d.samples.shift();
  };

  const onRelease = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved) {
      // Tap: rotate to the row under the finger (asin undoes the wheel foreshortening).
      const r = e.currentTarget.getBoundingClientRect();
      const ratio = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / RADIUS));
      return goTo(clamp(Math.round(position.get()) + Math.round((Math.asin(ratio) * 180) / Math.PI / ITEM_ANGLE)));
    }
    const [first] = d.samples;
    const last = d.samples[d.samples.length - 1];
    const time = (last.t - first.t) / 1000;
    const stopped = e.timeStamp - last.t > VELOCITY_WINDOW_MS;
    const velocity = time > 0 && !stopped ? (last.v - first.v) / time : 0;
    const p = position.get();
    const pastEnd = !wraps && (p < 0 || p > total - 1);
    if (reduceMotion || pastEnd || Math.abs(velocity) < 2) return goTo(clamp(Math.round(p)));
    animation.current?.stop();
    animation.current = animate(position, clamp(Math.round(p + velocity * GLIDE)), {
      type: "spring", velocity, stiffness: 140, damping: 24, restDelta: 0.005, onComplete: settle,
    });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = Math.round(position.get());
    const steps: Record<string, number> = { ArrowUp: -1, ArrowDown: 1, PageUp: -5, PageDown: 5 };
    let target: number;
    if (e.key === "Home") target = i - mod(i, total);
    else if (e.key === "End") target = i - mod(i, total) + total - 1;
    else if (e.key in steps) target = clamp(i + steps[e.key]);
    else return;
    e.preventDefault();
    animation.current?.stop();
    pointerType.current = "keyboard";
    position.jump(target);
    settle();
  };

  // Mouse wheel / trackpad: rotates and settles on the nearest row when it stops.
  const wheel = useRef({ goTo, clamp, wraps, total });
  wheel.current = { goTo, clamp, wraps, total };
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    let timer: number | undefined;
    const onScroll = (e: WheelEvent) => {
      e.preventDefault();
      animation.current?.stop();
      animation.current = null;
      pointerType.current = "mouse";
      const w = wheel.current;
      const raw = position.get() + (e.deltaY / ITEM_HEIGHT) * 0.4;
      position.set(w.wraps ? raw : Math.min(Math.max(raw, -0.4), w.total - 1 + 0.4));
      window.clearTimeout(timer);
      timer = window.setTimeout(() => wheel.current.goTo(wheel.current.clamp(Math.round(position.get()))), 120);
    };
    node.addEventListener("wheel", onScroll, { passive: false });
    return () => {
      node.removeEventListener("wheel", onScroll);
      window.clearTimeout(timer);
    };
  }, [position]);

  const rows: number[] = [];
  for (let i = center - WINDOW; i <= center + WINDOW; i++) if (wraps || (i >= 0 && i < total)) rows.push(i);

  return (
    <div
      ref={ref}
      role="spinbutton"
      tabIndex={0}
      aria-label={column.label}
      aria-valuemin={0}
      aria-valuemax={total - 1}
      aria-valuenow={index}
      aria-valuetext={options[index]?.label}
      onKeyDown={onKey}
      onPointerDown={onPressDown}
      onPointerMove={onMove}
      onPointerUp={onRelease}
      onPointerCancel={onRelease}
      onLostPointerCapture={onRelease}
      className="relative w-16 cursor-grab touch-none rounded outline-none focus-visible:shadow-focus active:cursor-grabbing"
      style={{ height: VIEW_HEIGHT }}
    >
      {/* The fade lives on an inner layer so the focus ring does not blur. */}
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_34%,#000_66%,transparent)]">
        <Drum drum={drum} rows={rows} optionAt={optionAt} className="text-fg-3" />
        <Drum drum={drum} rows={rows} optionAt={optionAt} className="font-semibold text-fg-1" clipped />
      </div>
    </div>
  );
}

/** Drawn twice: faded underneath; strong on top, clipped to the selection band. */
function Drum({ drum, rows, optionAt, className, clipped = false }: {
  drum: MotionValue<string>;
  rows: number[];
  optionAt: (i: number) => Option;
  className: string;
  clipped?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 [perspective:1000px] ${clipped ? "[clip-path:inset(calc(50%_-_18px)_0_calc(50%_-_18px)_0)]" : ""}`}
    >
      <motion.div className="absolute inset-x-0 top-1/2 [transform-style:preserve-3d]" style={{ transform: drum }}>
        {rows.map((i) => (
          <div
            key={i}
            className={`mono absolute inset-x-0 -top-[18px] flex h-9 items-center justify-center text-xl tabular-nums [backface-visibility:hidden] ${className}`}
            style={{ transform: `rotateX(${-i * ITEM_ANGLE}deg) translateZ(${RADIUS}px)` }}
          >
            {optionAt(i).label}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
