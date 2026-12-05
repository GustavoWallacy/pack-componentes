import { AvatarTooltip } from "@/components/tooltip/AvatarTooltip";

const people = [
  { name: "Alex Kim", description: "Online, available", tone: "bg-indigo-500" },
  { name: "Sam Rivera", description: "Online, in a meeting", tone: "bg-emerald-500" },
  { name: "Jordan Lee", description: "Away", tone: "bg-amber-500" },
  { name: "Taylor Chen", tone: "bg-rose-500" },
];

const initials = (n: string) => n.split(" ").map((p) => p[0]).join("");

export default function AvatarTooltipDemo() {
  return (
    <div className="flex flex-col items-center gap-4 p-16">
      <div className="flex -space-x-2">
        {people.map((p) => (
          <AvatarTooltip key={p.name} name={p.name} description={p.description}>
            <span
              tabIndex={0}
              data-capture-hover={p.name === "Alex Kim" || undefined}
              className={`grid h-10 w-10 place-items-center rounded-full border-2 border-surface-0 text-xs font-semibold text-white outline-none focus-visible:shadow-focus ${p.tone}`}
            >
              {initials(p.name)}
            </span>
          </AvatarTooltip>
        ))}
      </div>
      <p className="helper">Move the mouse across an avatar: the bubble tilts and sways with it.</p>
    </div>
  );
}
