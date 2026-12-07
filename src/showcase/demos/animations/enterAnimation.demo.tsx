import { useState } from "react";
import { CHART_ANIMATION, useAnimateOnEnter } from "@/components/animations/enterAnimation";

const bars = [42, 68, 35, 80, 55];

function Chart({ animate }: { animate: boolean }) {
  return (
    <div className="flex h-32 items-end gap-3">
      {bars.map((h, i) => (
        <div
          key={i}
          className="w-8 rounded-t bg-acento"
          style={{
            height: `${h}%`,
            transition: animate ? `height ${CHART_ANIMATION.animationDuration}ms ease-out ${CHART_ANIMATION.animationBegin}ms` : "none",
          }}
        />
      ))}
    </div>
  );
}

function Panel({ run }: { run: number }) {
  // Re-mounted by `key` to replay the entry animation.
  const animate = useAnimateOnEnter(true);
  return (
    <div key={run} className="flex flex-col gap-2">
      <Chart animate={animate} />
      <span className="mono text-xs text-fg-3">animate = {String(animate)}</span>
    </div>
  );
}

export default function EnterAnimationDemo() {
  const [run, setRun] = useState(0);
  return (
    <div className="flex flex-col items-start gap-4">
      <Panel key={run} run={run} />
      <button
        onClick={() => setRun((r) => r + 1)}
        className="rounded border border-[color:var(--line-2)] bg-surface-2 px-3 py-1.5 text-sm text-fg-1 hover:bg-surface-3"
      >
        Repetir entrada
      </button>
      <p className="helper max-w-md">
        O hook retorna <code>true</code> por ~1,1 s após a montagem e depois <code>false</code>, então mudanças de dados posteriores não repetem a animação.
      </p>
    </div>
  );
}
