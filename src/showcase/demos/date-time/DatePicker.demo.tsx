import { useState } from "react";
import { DatePicker } from "@/components/date-time/DatePicker";

const TODAY = "2026-10-16";

export default function DatePickerDemo() {
  const [due, setDue] = useState<string | null>("2026-10-22");
  const [start, setStart] = useState<string | null>(null);
  return (
    <div className="grid max-w-md grid-cols-2 gap-3">
      <span data-capture-trigger className="contents"><DatePicker label="Data de entrega" value={due} today={TODAY} onChange={setDue} /></span>
      <DatePicker label="Data de início" value={start} today={TODAY} onChange={setStart} />
    </div>
  );
}
