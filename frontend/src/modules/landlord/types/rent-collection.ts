export type PaymentStatus = "paid" | "pending" | "overdue" | "partially_paid";

export type PaymentMethod = "cash" | "upi" | "bank_transfer" | "card" | "cheque";

export interface PaymentHistoryEntry {
  id: string;
  period: string;
  amount: number;
  lateFee?: number;
  paymentMethod: PaymentMethod;
  status: PaymentStatus;
}

export interface RentRecord {
  id: string;
  tenantId: string;
  tenantName: string;
  tenantPhone: string;
  roomNumber: string;
  propertyId: string;
  propertyName: string;
  monthlyRent: number;
  dueDate: string;
  paymentDate: string | null;
  status: PaymentStatus;
  lateFee: number;
  paymentMethod: PaymentMethod | null;
  pendingAmount: number;
  totalPaid: number;
  transactionId: string | null;
  notes?: string;
  paymentHistory: PaymentHistoryEntry[];
}

export interface CollectionSummaryStat {
  label: string;
  value: string;
  trend?: {
    value: string;
    positive: boolean;
  };
}

export interface CollectionSummary {
  netCollection: number;
  currentMonthCollection: number;
  pendingCollection: number;
  overdueAmount: number;
  paidTenants: number;
  totalTenants: number;
  dueTenants: number;
  trends: {
    netCollection: CollectionSummaryStat["trend"];
    currentMonthCollection: CollectionSummaryStat["trend"];
    overdueAmount: CollectionSummaryStat["trend"];
  };
}

export interface CollectionTrendPoint {
  month: string;
  amount: number;
}

export type CollectionAlertType = "danger" | "warning" | "success";

export interface CollectionAlert {
  id: string;
  type: CollectionAlertType;
  message: string;
}

export interface QuickAnalytics {
  today: number;
  thisWeek: number;
  thisMonth: number;
  lastMonth: number;
}
