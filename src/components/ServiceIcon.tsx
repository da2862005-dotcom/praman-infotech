import {
  Cpu,
  Globe,
  Layers,
  Megaphone,
  PenTool,
  Search,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceIconKey;
  className?: string;
}) {
  switch (name) {
    case "globe":
      return <Globe className={className} strokeWidth={1.65} />;
    case "layers":
      return <Layers className={className} strokeWidth={1.65} />;
    case "penTool":
      return <PenTool className={className} strokeWidth={1.65} />;
    case "megaphone":
      return <Megaphone className={className} strokeWidth={1.65} />;
    case "search":
      return <Search className={className} strokeWidth={1.65} />;
    case "cpu":
      return <Cpu className={className} strokeWidth={1.65} />;
  }
}
