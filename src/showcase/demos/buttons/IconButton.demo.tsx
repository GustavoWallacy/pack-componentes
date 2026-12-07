import { Bell, Settings, Share2 } from "lucide-react";
import { IconButton } from "@/components/buttons/IconButton";

export default function IconButtonDemo() {
  return (
    <div className="flex items-center gap-3">
      <IconButton icon={Settings} label="Configurações" />
      <IconButton icon={Share2} label="Compartilhar" />
      <IconButton icon={Bell} label="Notificações" count={3} />
      <IconButton icon={Bell} label="Notificações (muitas)" count={120} />
    </div>
  );
}
