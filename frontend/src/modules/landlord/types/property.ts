import type { Room } from "@/modules/landlord/types/room";

export type PropertyStatus = "active" | "inactive";

export interface Property {
  id: string;
  name: string;
  address: string;
  totalRooms: number;
  occupiedRooms: number;
  vacantRooms: number;
  monthlyIncome: number;
  status: PropertyStatus;
}

export interface PropertyStatistics {
  totalRooms: number;
  occupiedRooms: number;
  vacantRooms: number;
  totalTenants: number;
  girls: number;
  boys: number;
}

export interface PropertyAccountSummary {
  netCollectedAmount: number;
  thisMonthCollection: number;
  paidTenantsCount: number;
  dueTenantsCount: number;
}

export interface PropertyDetail extends Property {
  fullAddress: string;
  statistics: PropertyStatistics;
  accountSummary: PropertyAccountSummary;
  rooms: Room[];
}
