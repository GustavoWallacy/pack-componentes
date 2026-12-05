import { useState } from "react";
import { Select } from "@/components/dropdown/Select";

const statuses = ["Backlog", "In progress", "In review", "Done"];
const people = ["Alex Kim", "Sam Rivera", "Jordan Lee"];

export default function SelectDemo() {
  const [status, setStatus] = useState<string | null>("In progress");
  const [owner, setOwner] = useState<string | null>(null);
  return (
    <div className="grid max-w-md grid-cols-2 gap-3">
      <span data-capture-trigger className="contents"><Select label="Status" value={status} empty="Pick a status" options={statuses} onSelect={setStatus} /></span>
      <Select label="Owner" value={owner} empty="Assign owner" options={people} onSelect={setOwner} />
      <Select label="Read-only" value="Done" empty="-" options={statuses} />
      <Select label="Reviewer" value={null} empty="Nobody online" options={[]} onSelect={() => {}} noOptions="No one online." />
    </div>
  );
}
