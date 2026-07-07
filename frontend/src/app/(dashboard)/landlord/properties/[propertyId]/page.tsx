import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PropertyDetailsView } from "@/modules/landlord/components/property-details/property-details-view";
import { getPropertyDetailById } from "@/modules/landlord/utils/get-property-detail";

interface PropertyDetailsPageProps {
  params: Promise<{ propertyId: string }>;
}

export async function generateMetadata({
  params,
}: PropertyDetailsPageProps): Promise<Metadata> {
  const { propertyId } = await params;
  const property = getPropertyDetailById(propertyId);

  return {
    title: property
      ? `${property.name} | Rent Management System`
      : "Property Not Found | Rent Management System",
  };
}

export default async function PropertyDetailsPage({
  params,
}: PropertyDetailsPageProps) {
  const { propertyId } = await params;

  if (!getPropertyDetailById(propertyId)) {
    notFound();
  }

  return <PropertyDetailsView propertyId={propertyId} />;
}
