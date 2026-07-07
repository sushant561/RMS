import type { Property } from "@/modules/landlord/types/property";
import type { DashboardStats } from "@/modules/landlord/types/dashboard";
import { DUMMY_TOTAL_RENT_COLLECTION } from "@/modules/landlord/constants/dashboard";

export const DUMMY_PROPERTIES: Property[] = [
  {
    id: "prop-001",
    name: "Sunrise Residency",
    address: "Sector 18, Noida",
    totalRooms: 20,
    occupiedRooms: 18,
    vacantRooms: 2,
    monthlyIncome: 144000,
    status: "active",
  },
  {
    id: "prop-002",
    name: "Green Valley Apartment",
    address: "Koramangala, Bangalore",
    totalRooms: 12,
    occupiedRooms: 10,
    vacantRooms: 2,
    monthlyIncome: 85000,
    status: "active",
  },
  {
    id: "prop-003",
    name: "City View PG",
    address: "MG Road, Pune",
    totalRooms: 30,
    occupiedRooms: 28,
    vacantRooms: 2,
    monthlyIncome: 210000,
    status: "active",
  },
  {
    id: "prop-004",
    name: "Royal Heights",
    address: "Bandra West, Mumbai",
    totalRooms: 8,
    occupiedRooms: 7,
    vacantRooms: 1,
    monthlyIncome: 175000,
    status: "active",
  },
  {
    id: "prop-005",
    name: "Lake Side Residency",
    address: "Salt Lake, Kolkata",
    totalRooms: 15,
    occupiedRooms: 12,
    vacantRooms: 3,
    monthlyIncome: 96000,
    status: "active",
  },
  {
    id: "prop-006",
    name: "Urban Nest",
    address: "Cyber City, Gurgaon",
    totalRooms: 24,
    occupiedRooms: 20,
    vacantRooms: 4,
    monthlyIncome: 168000,
    status: "active",
  },
];

export function computeDashboardStats(properties: Property[]): DashboardStats {
  return {
    totalProperties: properties.length,
    totalRooms: properties.reduce((sum, property) => sum + property.totalRooms, 0),
    activeTenants: properties.reduce(
      (sum, property) => sum + property.occupiedRooms,
      0,
    ),
    totalRentCollection: DUMMY_TOTAL_RENT_COLLECTION,
  };
}
