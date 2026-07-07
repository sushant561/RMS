import {
  DoorClosed,
  DoorOpen,
  UserRound,
  Users,
  UserCheck,
} from "lucide-react";

import { StatCard } from "@/modules/landlord/components/dashboard/stat-card";
import type { PropertyStatistics } from "@/modules/landlord/types/property";

interface PropertyStatsProps {
  statistics: PropertyStatistics;
}

const STATS_CONFIG = [
  {
    key: "totalRooms" as const,
    label: "Total Rooms",
    icon: DoorOpen,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
  {
    key: "occupiedRooms" as const,
    label: "Occupied Rooms",
    icon: UserCheck,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
  {
    key: "vacantRooms" as const,
    label: "Vacant Rooms",
    icon: DoorClosed,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
  {
    key: "totalTenants" as const,
    label: "Total Tenants",
    icon: Users,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
  {
    key: "girls" as const,
    label: "Girls",
    icon: UserRound,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
  {
    key: "boys" as const,
    label: "Boys",
    icon: UserRound,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
];

export function PropertyStats({ statistics }: PropertyStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
      {STATS_CONFIG.map((config) => (
        <StatCard
          key={config.key}
          label={config.label}
          value={config.format(statistics[config.key])}
          icon={config.icon}
        />
      ))}
    </div>
  );
}
