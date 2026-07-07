import {
  DUMMY_PROPERTY_DETAILS_MAP,
} from "@/modules/landlord/data/dummy-property-details";
import type { PropertyDetail } from "@/modules/landlord/types/property";

export function getPropertyDetailById(id: string): PropertyDetail | undefined {
  return DUMMY_PROPERTY_DETAILS_MAP.get(id);
}
