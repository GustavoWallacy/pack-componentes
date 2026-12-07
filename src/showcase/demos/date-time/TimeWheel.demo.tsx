import { useState } from "react";
import { TimeWheel } from "@/components/date-time/TimeWheel";

export default function TimeWheelDemo() {
  const [full, setFull] = useState<string | null>("09:41");
  const [slots, setSlots] = useState<string | null>("14:30");
  return (
    <div className="flex flex-wrap gap-8">
      <div>
        <p className="label-micro mb-2">Dia inteiro: {full}</p>
        <div className="w-fit rounded border border-line-1 bg-surface-4">
          <TimeWheel value={full} onChange={setFull} />
        </div>
      </div>
      <div>
        <p className="label-micro mb-2">Grade 09-17h, :00 / :30: {slots}</p>
        <div className="w-fit rounded border border-line-1 bg-surface-4">
          <TimeWheel value={slots} onChange={setSlots} grid={{ hours: [9, 10, 11, 12, 13, 14, 15, 16, 17], minutes: [0, 30] }} />
        </div>
      </div>
    </div>
  );
}
