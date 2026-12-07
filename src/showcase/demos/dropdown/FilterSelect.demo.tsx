import { useState } from "react";
import { Folder, Tag } from "lucide-react";
import { FilterSelect, type FilterOption } from "@/components/dropdown/FilterSelect";

const categories: FilterOption[] = [
  { value: "Livros", count: 42, color: "#6366f1" },
  { value: "Jogos", count: 18, color: "#16a34a" },
  { value: "Jardim", count: 7, color: "#d97706" },
  { value: "Cozinha", count: 31 },
];
const cities: FilterOption[] = ["Recife", "Curitiba", "Manaus", "Salvador", "Belém", "Natal", "Goiânia", "Vitória"].map((value) => ({ value }));

export default function FilterSelectDemo() {
  const [multi, setMulti] = useState<string[]>([]);
  const [single, setSingle] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>("Natal");
  return (
    <div className="flex flex-wrap items-start gap-3">
      <span data-capture-trigger className="contents"><FilterSelect align="left" multiple label="Categoria" icon={Tag} options={categories} value={multi} onChange={setMulti} /></span>
      <FilterSelect align="left" label="Pasta" icon={Folder} options={categories} value={single} onChange={setSingle} />
      <FilterSelect align="left" label="Cidade" options={cities} value={city} onChange={setCity} />
    </div>
  );
}
