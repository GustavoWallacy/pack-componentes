import { useState } from "react";
import { Select } from "@/components/dropdown/Select";

const statuses = ["Pendente", "Em andamento", "Em revisão", "Concluído"];
const people = ["Ana Souza", "Bruno Lima", "Carla Mendes"];

export default function SelectDemo() {
  const [status, setStatus] = useState<string | null>("Em andamento");
  const [owner, setOwner] = useState<string | null>(null);
  return (
    <div className="grid max-w-md grid-cols-2 gap-3">
      <span data-capture-trigger className="contents"><Select label="Status" value={status} empty="Escolher status" options={statuses} onSelect={setStatus} /></span>
      <Select label="Responsável" value={owner} empty="Atribuir responsável" options={people} onSelect={setOwner} />
      <Select label="Somente leitura" value="Concluído" empty="-" options={statuses} />
      <Select label="Revisor" value={null} empty="Ninguém online" options={[]} onSelect={() => {}} noOptions="Ninguém online." />
    </div>
  );
}
