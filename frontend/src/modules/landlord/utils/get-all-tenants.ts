import { DUMMY_PROPERTY_DETAILS } from "@/modules/landlord/data/dummy-property-details";
import type {
  PropertyTenantGroup,
  TenantWithContext,
} from "@/modules/landlord/types/tenant";

export function getAllTenantsGroupedByProperty(): PropertyTenantGroup[] {
  const groups = DUMMY_PROPERTY_DETAILS.map((property) => {
    const tenants: TenantWithContext[] = property.rooms.flatMap((room) =>
      room.tenants.map((tenant) => ({
        ...tenant,
        propertyId: property.id,
        propertyName: property.name,
        roomNumber: room.roomNumber,
      })),
    );

    return {
      propertyId: property.id,
      propertyName: property.name,
      tenants,
    };
  }).filter((group) => group.tenants.length > 0);

  return groups.sort((a, b) => a.propertyName.localeCompare(b.propertyName));
}

export function getTotalTenantCount(groups: PropertyTenantGroup[]): number {
  return groups.reduce((total, group) => total + group.tenants.length, 0);
}
