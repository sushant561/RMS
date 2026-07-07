"use client";

import { useEffect, useMemo, useState } from "react";

import { CollectRentModal } from "@/modules/landlord/components/rent-collection/collect-rent-modal";
import { CollectionAlerts } from "@/modules/landlord/components/rent-collection/collection-alerts";
import { CollectionChart } from "@/modules/landlord/components/rent-collection/collection-chart";
import { CollectionFilters } from "@/modules/landlord/components/rent-collection/collection-filters";
import { CollectionSummaryCards } from "@/modules/landlord/components/rent-collection/collection-summary-cards";
import { PaymentDetailsDrawer } from "@/modules/landlord/components/rent-collection/payment-details-drawer";
import { QuickAnalyticsCards } from "@/modules/landlord/components/rent-collection/quick-analytics-cards";
import { RentCollectionSkeleton } from "@/modules/landlord/components/rent-collection/rent-collection-skeleton";
import { RentCollectionTable } from "@/modules/landlord/components/rent-collection/rent-collection-table";
import { LOADING_DELAY_MS } from "@/modules/landlord/constants/dashboard";
import { DUMMY_RENT_RECORDS } from "@/modules/landlord/data/dummy-rent-records";
import type { RentRecord } from "@/modules/landlord/types/rent-collection";

export function RentCollectionView() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedRecord, setSelectedRecord] = useState<RentRecord | null>(null);
  const [collectRecord, setCollectRecord] = useState<RentRecord | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const records = useMemo(() => DUMMY_RENT_RECORDS, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, LOADING_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  const handleRowClick = (record: RentRecord) => {
    setSelectedRecord(record);
    setIsDrawerOpen(true);
  };

  const handleCollectRent = (record: RentRecord) => {
    setCollectRecord(record);
    setIsModalOpen(true);
  };

  if (isLoading) {
    return <RentCollectionSkeleton />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Rent Collection</h2>
        <p className="text-sm text-muted-foreground">
          Monitor rent collection, payment status, and tenant payment history.
        </p>
      </div>

      <CollectionSummaryCards />
      <CollectionChart />
      <CollectionAlerts />
      <CollectionFilters />
      <RentCollectionTable
        records={records}
        onRowClick={handleRowClick}
        onCollectRent={handleCollectRent}
      />
      <QuickAnalyticsCards />

      <PaymentDetailsDrawer
        record={selectedRecord}
        open={isDrawerOpen}
        onOpenChange={setIsDrawerOpen}
      />

      <CollectRentModal
        record={collectRecord}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
}
