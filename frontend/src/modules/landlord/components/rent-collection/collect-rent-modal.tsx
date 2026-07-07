"use client";

import { useMemo, useState } from "react";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { PAYMENT_METHOD_OPTIONS } from "@/modules/landlord/constants/rent-collection";
import type { RentRecord } from "@/modules/landlord/types/rent-collection";
import { formatCurrency } from "@/modules/landlord/utils/format-currency";
import { formatDate } from "@/modules/landlord/utils/format-date";
import { cn } from "@/lib/utils";

interface CollectRentModalProps {
  record: RentRecord | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CollectRentModal({
  record,
  open,
  onOpenChange,
}: CollectRentModalProps) {
  const [paymentDate, setPaymentDate] = useState<Date | undefined>(new Date());

  const totalAmount = useMemo(() => {
    if (!record) {
      return 0;
    }

    return record.monthlyRent + record.lateFee;
  }, [record]);

  if (!record) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Collect Rent</DialogTitle>
          <DialogDescription>
            Record a rent payment for {record.tenantName}.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="rounded-lg bg-muted/50 p-4 text-sm">
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div>
                <p className="text-muted-foreground">Tenant</p>
                <p className="font-medium">{record.tenantName}</p>
              </div>
              <div>
                <p className="text-muted-foreground">Room Number</p>
                <p className="font-medium">{record.roomNumber}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-muted-foreground">Property</p>
                <p className="font-medium">{record.propertyName}</p>
              </div>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="monthly-rent">Monthly Rent</Label>
              <Input id="monthly-rent" value={formatCurrency(record.monthlyRent)} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="due-date">Due Date</Label>
              <Input id="due-date" value={formatDate(record.dueDate)} readOnly />
            </div>
            <div className="space-y-2">
              <Label htmlFor="payment-amount">Payment Amount</Label>
              <Input
                id="payment-amount"
                defaultValue={String(record.monthlyRent)}
                readOnly
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="late-fee">Late Fee</Label>
              <Input
                id="late-fee"
                value={record.lateFee > 0 ? formatCurrency(record.lateFee) : "—"}
                readOnly
              />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="total-amount">Total Amount</Label>
              <Input id="total-amount" value={formatCurrency(totalAmount)} readOnly />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Payment Method</Label>
              <Select defaultValue="upi">
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select method" />
                </SelectTrigger>
                <SelectContent>
                  {PAYMENT_METHOD_OPTIONS.filter((option) => option.value !== "all").map(
                    (option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Payment Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !paymentDate && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 size-4" />
                    {paymentDate ? formatDate(paymentDate.toISOString()) : "Pick a date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={paymentDate}
                    onSelect={setPaymentDate}
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" placeholder="Add payment notes..." readOnly />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button disabled>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
