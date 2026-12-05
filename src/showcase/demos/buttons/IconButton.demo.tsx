import { Bell, Settings, Share2 } from "lucide-react";
import { IconButton } from "@/components/buttons/IconButton";

export default function IconButtonDemo() {
  return (
    <div className="flex items-center gap-3">
      <IconButton icon={Settings} label="Settings" />
      <IconButton icon={Share2} label="Share" />
      <IconButton icon={Bell} label="Notifications" count={3} />
      <IconButton icon={Bell} label="Notifications (many)" count={120} />
    </div>
  );
}
