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
      <ToggleButton icon={Eye} label="Focus mode" pressed={focus} onToggle={setFocus} />
      <ToggleButton label="Starred only" pressed={starred} onToggle={setStarred} />
      <Tooltip text="Watch this project">
        <ToggleButton icon={Star} label="Watch" iconOnly pressed={watching} onToggle={setWatching} />
      </Tooltip>
    </div>
  );
}
