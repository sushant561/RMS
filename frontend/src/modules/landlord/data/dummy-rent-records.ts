import type {
  PaymentHistoryEntry,
  PaymentMethod,
  PaymentStatus,
  RentRecord,
} from "@/modules/landlord/types/rent-collection";
import { getAllTenantsGroupedByProperty } from "@/modules/landlord/utils/get-all-tenants";

const STATUSES: PaymentStatus[] = ["paid", "pending", "overdue", "partially_paid"];
const METHODS: PaymentMethod[] = ["cash", "upi", "bank_transfer", "card", "cheque"];
const HISTORY_MONTHS = [
  "July 2026",
  "June 2026",
  "May 2026",
  "April 2026",
  "March 2026",
  "February 2026",
];

function buildPaymentHistory(
  tenantId: string,
  monthlyRent: number,
  index: number,
): PaymentHistoryEntry[] {
  return HISTORY_MONTHS.slice(0, 4 + (index % 3)).map((period, historyIndex) => {
    const hasLateFee = historyIndex === 1 && index % 5 === 0;
    const method = METHODS[(index + historyIndex) % METHODS.length];

    return {
      id: `${tenantId}-hist-${historyIndex}`,
      period,
      amount: monthlyRent,
      lateFee: hasLateFee ? 200 : undefined,
      paymentMethod: method,
      status: hasLateFee ? "partially_paid" : "paid",
    };
  });
}

function buildRentRecord(
  tenant: ReturnType<typeof getAllTenantsGroupedByProperty>[number]["tenants"][number],
  index: number,
): RentRecord {
  const status = STATUSES[index % STATUSES.length];
  const monthlyRent = 6000 + (index % 7) * 500;
  const lateFee =
    status === "overdue" ? 300 + (index % 3) * 100 : status === "partially_paid" ? 200 : 0;
  const paymentMethod =
    status === "paid" || status === "partially_paid"
      ? METHODS[index % METHODS.length]
      : null;
  const pendingAmount =
    status === "partially_paid" ? monthlyRent / 2 : status === "pending" || status === "overdue" ? monthlyRent : 0;
  const totalPaid =
    status === "paid"
      ? monthlyRent
      : status === "partially_paid"
        ? monthlyRent - pendingAmount
        : 0;

  const dueDay = tenant.defaultDueDate;
  const dueDate = `2026-07-${String(dueDay).padStart(2, "0")}`;
  const paymentDate =
    status === "paid" || status === "partially_paid"
      ? `2026-07-${String(Math.min(dueDay + (index % 3), 28)).padStart(2, "0")}`
      : null;

  return {
    id: `rent-${String(index + 1).padStart(3, "0")}`,
    tenantId: tenant.id,
    tenantName: tenant.fullName,
    tenantPhone: tenant.phone,
    roomNumber: tenant.roomNumber,
    propertyId: tenant.propertyId,
    propertyName: tenant.propertyName,
    monthlyRent,
    dueDate,
    paymentDate,
    status,
    lateFee,
    paymentMethod,
    pendingAmount,
    totalPaid,
    transactionId:
      paymentMethod !== null ? `TXN${String(100000 + index).slice(-6)}` : null,
    paymentHistory: buildPaymentHistory(tenant.id, monthlyRent, index),
  };
}

function generateRentRecords(): RentRecord[] {
  const groups = getAllTenantsGroupedByProperty();
  const allTenants = groups.flatMap((group) => group.tenants);

  return allTenants.slice(0, 28).map((tenant, index) => buildRentRecord(tenant, index));
}

export const DUMMY_RENT_RECORDS: RentRecord[] = generateRentRecords();

export const DUMMY_RENT_RECORDS_MAP = new Map(
  DUMMY_RENT_RECORDS.map((record) => [record.id, record]),
);

export function getRentRecordById(id: string): RentRecord | undefined {
  return DUMMY_RENT_RECORDS_MAP.get(id);
}
