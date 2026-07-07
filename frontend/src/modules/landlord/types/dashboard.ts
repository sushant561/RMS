import type { LucideIcon } from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  scrollToId?: string;
}

export interface DashboardStat {
  label: string;
  value: string;
  icon: LucideIcon;
}

export interface DashboardStats {
  totalProperties: number;
  totalRooms: number;
  activeTenants: number;
  totalRentCollection: number;
}
