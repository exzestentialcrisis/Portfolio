import type { IconType } from "react-icons";
import { FaDatabase } from "react-icons/fa";
import { FaHeartPulse } from "react-icons/fa6";
import { SiFedora, SiFigma, SiFlutter, SiLinux, SiPostgresql } from "react-icons/si";
import type { TechnologyIconKey } from "@/data/projects";

const technologyIcons: Record<TechnologyIconKey, IconType> = {
  database: FaDatabase,
  fedora: SiFedora,
  figma: SiFigma,
  flutter: SiFlutter,
  "health-connect": FaHeartPulse,
  linux: SiLinux,
  postgresql: SiPostgresql,
};

export function TechnologyIcon({ iconKey }: { iconKey?: TechnologyIconKey }) {
  if (!iconKey) return null;

  const Icon = technologyIcons[iconKey];
  return <Icon aria-hidden="true" className="size-5 shrink-0 text-muted transition-colors group-hover:text-accent group-focus-within:text-accent max-md:size-[18px]" />;
}
