import { PropertyCard } from "@/modules/landlord/components/dashboard/property-card";
import { PropertyCardSkeleton } from "@/modules/landlord/components/dashboard/property-card-skeleton";
import { PROPERTIES_SECTION_ID } from "@/modules/landlord/constants/dashboard";
import type { Property } from "@/modules/landlord/types/property";

interface PropertiesSectionProps {
  properties: Property[];
  isLoading?: boolean;
}

export function PropertiesSection({
  properties,
  isLoading = false,
}: PropertiesSectionProps) {
  return (
    <section id={PROPERTIES_SECTION_ID} className="scroll-mt-6 space-y-4">
      <div>
        <h2 className="text-xl font-semibold tracking-tight">Properties</h2>
        <p className="text-sm text-muted-foreground">
          Overview of your rental properties and occupancy status.
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <PropertyCardSkeleton key={index} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </section>
  );
}
