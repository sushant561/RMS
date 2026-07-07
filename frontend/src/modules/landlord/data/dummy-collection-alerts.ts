import type { CollectionAlert } from "@/modules/landlord/types/rent-collection";

export const DUMMY_COLLECTION_ALERTS: CollectionAlert[] = [
  {
    id: "alert-001",
    type: "danger",
    message: "4 tenants have overdue payments.",
  },
  {
    id: "alert-002",
    type: "warning",
    message: "3 tenants have rent due tomorrow.",
  },
  {
    id: "alert-003",
    type: "success",
    message: "₹1,12,000 has been collected this month.",
  },
];
