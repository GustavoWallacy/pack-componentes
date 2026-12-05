import { useState } from "react";
import { TimePicker } from "@/components/date-time/TimePicker";

const WORK_HOURS = { hours: [9, 10, 11, 12, 13, 14, 15, 16, 17], minutes: [0, 30] };

export default function TimePickerDemo() {
  const [any, setAny] = useState<string | null>("08:15");
  const [slot, setSlot] = useState<string | null>("14:30");
  return (
    <div className="grid max-w-md grid-cols-2 gap-3">
      <span data-capture-trigger className="contents"><TimePicker label="Any time" value={any} onChange={setAny} /></span>
      <TimePicker label="Meeting slot (09-17, :00/:30)" value={slot} onChange={setSlot} grid={WORK_HOURS} />
    </div>
  );
}
