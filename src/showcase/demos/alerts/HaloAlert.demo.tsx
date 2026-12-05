import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { HaloAlert } from "@/components/alerts/HaloAlert";

export default function HaloAlertDemo() {
  const [shown, setShown] = useState(false);
  return (
    <div className="flex flex-col items-start gap-3">
      <p className="text-sm text-fg-2">The alert does not block the screen and does not close by itself: the consumer decides how long it stays.</p>
      <button
        type="button"
        onClick={() => setShown((s) => !s)}
        className="rounded border border-[color:var(--line-2)] px-3 py-1.5 text-sm text-fg-1 hover:bg-[color:var(--line-1)]"
      >
        {shown ? "Hide alert" : "Show alert"}
      </button>
      {shown && (
        <HaloAlert
          icon={AlertTriangle}
          title="Traffic spike detected"
          text="Requests are 4x above normal. Extra capacity is being added; no action needed."
        />
      )}
    </div>
  );
}
