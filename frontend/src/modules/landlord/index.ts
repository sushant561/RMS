export { LandlordDashboard } from "@/modules/landlord/components/dashboard/landlord-dashboard";
export { PropertyDetailsView } from "@/modules/landlord/components/property-details/property-details-view";
export { TenantListView } from "@/modules/landlord/components/tenants/tenant-list-view";
export { RentCollectionView } from "@/modules/landlord/components/rent-collection/rent-collection-view";
export { DashboardShell } from "@/modules/landlord/components/layout/dashboard-shell";
export { DUMMY_PROPERTIES, computeDashboardStats } from "@/modules/landlord/data/dummy-properties";
export { DUMMY_RENT_RECORDS } from "@/modules/landlord/data/dummy-rent-records";
export { LANDLORD_NAV_ITEMS } from "@/modules/landlord/constants/navigation";
export { getPropertyDetailById } from "@/modules/landlord/utils/get-property-detail";
export { getRentRecordById } from "@/modules/landlord/data/dummy-rent-records";
export {
  getAllTenantsGroupedByProperty,
  getTotalTenantCount,
} from "@/modules/landlord/utils/get-all-tenants";
export type { Property, PropertyDetail, PropertyStatus, PropertyStatistics, PropertyAccountSummary } from "@/modules/landlord/types/property";
export type { Room, RoomStatus, RoomMarker } from "@/modules/landlord/types/room";
export type {
  Tenant,
  TenantGender,
  TenantWithContext,
  PropertyTenantGroup,
} from "@/modules/landlord/types/tenant";
export type { DashboardStat, DashboardStats, NavItem } from "@/modules/landlord/types/dashboard";
export type {
  PaymentStatus,
  PaymentMethod,
  PaymentHistoryEntry,
  RentRecord,
  CollectionSummary,
  CollectionTrendPoint,
  CollectionAlert,
  CollectionAlertType,
  QuickAnalytics,
} from "@/modules/landlord/types/rent-collection";
