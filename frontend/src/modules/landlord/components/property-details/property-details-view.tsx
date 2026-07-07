"use client";

import { useEffect, useState } from "react";

import { AccountSummary } from "@/modules/landlord/components/property-details/account-summary";
import { PropertyDetailsSkeleton } from "@/modules/landlord/components/property-details/property-details-skeleton";
import { PropertyHeader } from "@/modules/landlord/components/property-details/property-header";
import { PropertyInfoCard } from "@/modules/landlord/components/property-details/property-info-card";
import { PropertyStats } from "@/modules/landlord/components/property-details/property-stats";
import { RoomList } from "@/modules/landlord/components/property-details/room-list";
import { LOADING_DELAY_MS } from "@/modules/landlord/constants/dashboard";
import { getPropertyDetailById } from "@/modules/landlord/utils/get-property-detail";

interface PropertyDetailsViewProps {
  propertyId: string;
}

export function PropertyDetailsView({ propertyId }: PropertyDetailsViewProps) {
  const [isLoading, setIsLoading] = useState(true);
  const property = getPropertyDetailById(propertyId);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, LOADING_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [propertyId]);

  if (!property) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Property Not Found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The requested property could not be found.
        </p>
      </div>
    );
  }

  if (isLoading) {
    return <PropertyDetailsSkeleton />;
  }

  return (
    <div className="space-y-8">
      <PropertyHeader rooms={property.rooms} propertyName={property.name} />
      <PropertyInfoCard property={property} />
      <PropertyStats statistics={property.statistics} />
      <AccountSummary accountSummary={property.accountSummary} />
      <RoomList rooms={property.rooms} />
    </div>
  );
}
