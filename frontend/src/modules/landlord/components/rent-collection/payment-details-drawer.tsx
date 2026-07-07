"use client";

import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { PaymentTimeline } from "@/modules/landlord/components/rent-collection/payment-timeline";
import { StatusBadge } from "@/modules/landlord/components/rent-collection/status-badge";
import { PAYMENT_METHOD_LABELS } from "@/modules/landlord/constants/rent-collection";
import type { RentRecord } from "@/modules/landlord/types/rent-collection";
import { formatCurrency } from "@/modules/landlord/utils/format-currency";
import { formatDate } from "@/modules/landlord/utils/format-date";

interface PaymentDetailsDrawerProps {
  record: RentRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function DetailItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  );
}

export function PaymentDetailsDrawer({
  record,
  open,
  onOpenChange,
}: PaymentDetailsDrawerProps) {
  if (!record) {
    return null;
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>Payment Details</SheetTitle>
          <SheetDescription>
            Detailed rent and payment information for {record.tenantName}.
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          <section className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Tenant Details
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <DetailItem label="Full Name" value={record.tenantName} />
              <DetailItem label="Phone Number" value={record.tenantPhone} />
              <DetailItem label="Room Number" value={record.roomNumber} />
              <DetailItem label="Property Name" value={record.propertyName} />
            </div>
          </section>

          <Separator />

          <section className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Payment Information
              </h3>
              <StatusBadge status={record.status} />
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <DetailItem label="Monthly Rent" value={formatCurrency(record.monthlyRent)} />
              <DetailItem
                label="Late Fee"
                value={record.lateFee > 0 ? formatCurrency(record.lateFee) : "—"}
              />
              <DetailItem label="Total Paid" value={formatCurrency(record.totalPaid)} />
              <DetailItem
                label="Pending Amount"
                value={formatCurrency(record.pendingAmount)}
              />
              <DetailItem
                label="Payment Method"
                value={
                  record.paymentMethod
                    ? PAYMENT_METHOD_LABELS[record.paymentMethod]
                    : "—"
                }
              />
              <DetailItem
                label="Transaction ID"
                value={record.transactionId ?? "—"}
              />
              <DetailItem
                label="Payment Date"
                value={record.paymentDate ? formatDate(record.paymentDate) : "—"}
              />
              <DetailItem label="Due Date" value={formatDate(record.dueDate)} />
            </div>
          </section>

          <Separator />

          <section className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Payment History
            </h3>
            <PaymentTimeline history={record.paymentHistory} />
          </section>

          <Button variant="outline" className="w-full" disabled>
            <Download className="size-4" />
            Download Receipt
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
