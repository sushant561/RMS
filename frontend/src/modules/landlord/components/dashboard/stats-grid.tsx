import { Building2, DoorOpen, IndianRupee, Users } from "lucide-react";

import { StatCard } from "@/modules/landlord/components/dashboard/stat-card";
import { StatCardSkeleton } from "@/modules/landlord/components/dashboard/stat-card-skeleton";
import type { DashboardStats } from "@/modules/landlord/types/dashboard";
import { formatCurrency } from "@/modules/landlord/utils/format-currency";

interface StatsGridProps {
  stats: DashboardStats;
  isLoading?: boolean;
}

const STAT_CONFIG = [
  {
    key: "totalProperties" as const,
    label: "Total Properties",
    icon: Building2,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
  {
    key: "totalRooms" as const,
    label: "Total Rooms",
    icon: DoorOpen,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
  {
    key: "activeTenants" as const,
    label: "Active Tenants",
    icon: Users,
    format: (value: number) => value.toLocaleString("en-IN"),
  },
  {
    key: "totalRentCollection" as const,
    label: "Total Rent Collection from Starting to Now",
    icon: IndianRupee,
    format: (value: number) => formatCurrency(value),
  },
];

export function StatsGrid({ stats, isLoading = false }: StatsGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <StatCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {STAT_CONFIG.map((config) => (
        <StatCard
          key={config.key}
          label={config.label}
          value={config.format(stats[config.key])}
          icon={config.icon}
        />
      ))}
    </div>
  );
}
