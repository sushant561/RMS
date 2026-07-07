import type { Metadata } from "next";

import { RentCollectionView } from "@/modules/landlord/components/rent-collection/rent-collection-view";

export const metadata: Metadata = {
  title: "Rent Collection | Rent Management System",
};

export default function RentCollectionPage() {
  return <RentCollectionView />;
}
