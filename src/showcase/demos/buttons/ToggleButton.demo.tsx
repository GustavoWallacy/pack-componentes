import { useState } from "react";
import { Eye, Star } from "lucide-react";
import { ToggleButton } from "@/components/buttons/ToggleButton";
import { Tooltip } from "@/components/tooltip/Tooltip";

export default function ToggleButtonDemo() {
  const [focus, setFocus] = useState(false);
  const [starred, setStarred] = useState(true);
  const [watching, setWatching] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ToggleButton icon={Eye} label="Modo foco" pressed={focus} onToggle={setFocus} />
      <ToggleButton label="Só favoritos" pressed={starred} onToggle={setStarred} />
      <Tooltip text="Acompanhar este projeto">
        <ToggleButton icon={Star} label="Acompanhar" iconOnly pressed={watching} onToggle={setWatching} />
      </Tooltip>
    </div>
  );
}
