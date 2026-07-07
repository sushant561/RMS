import type { Tenant } from "@/modules/landlord/types/tenant";

export type RoomStatus = "occupied" | "vacant";

export interface RoomMarker {
  roomNumber: string;
  top: number;
  left: number;
}

export interface Room {
  id: string;
  roomNumber: string;
  status: RoomStatus;
  tenants: Tenant[];
  marker?: RoomMarker;
}
