import type { CollectionSummary } from "@/modules/landlord/types/rent-collection";

export const DUMMY_COLLECTION_SUMMARY: CollectionSummary = {
  netCollection: 1845000,
  currentMonthCollection: 112000,
  pendingCollection: 24000,
  overdueAmount: 8000,
  paidTenants: 18,
  totalTenants: 22,
  dueTenants: 4,
  trends: {
    netCollection: { value: "+12% vs last month", positive: true },
    currentMonthCollection: { value: "+8% vs last month", positive: true },
    overdueAmount: { value: "-5% vs last month", positive: true },
  },
};
