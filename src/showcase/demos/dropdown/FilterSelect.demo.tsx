import { useState } from "react";
import { Folder, Tag } from "lucide-react";
import { FilterSelect, type FilterOption } from "@/components/dropdown/FilterSelect";

const categories: FilterOption[] = [
  { value: "Books", count: 42, color: "#6366f1" },
  { value: "Games", count: 18, color: "#16a34a" },
  { value: "Garden", count: 7, color: "#d97706" },
  { value: "Kitchen", count: 31 },
];
const cities: FilterOption[] = ["Lisbon", "Austin", "Osaka", "Toronto", "Nairobi", "Oslo", "Lima", "Cairo"].map((value) => ({ value }));

export default function FilterSelectDemo() {
  const [multi, setMulti] = useState<string[]>([]);
  const [single, setSingle] = useState<string | null>(null);
  const [city, setCity] = useState<string | null>("Oslo");
  return (
    <div className="flex flex-wrap items-start gap-3">
      <span data-capture-trigger className="contents"><FilterSelect multiple label="Category" icon={Tag} options={categories} value={multi} onChange={setMulti} /></span>
      <FilterSelect label="Folder" icon={Folder} options={categories} value={single} onChange={setSingle} />
      <FilterSelect label="City" options={cities} value={city} onChange={setCity} />
    </div>
  );
}
