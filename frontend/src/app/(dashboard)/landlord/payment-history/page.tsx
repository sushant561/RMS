import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Payment History | Rent Management System",
};

export default function PaymentHistoryPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-semibold tracking-tight">Payment History</h2>
      <p className="mt-2 text-sm text-muted-foreground">Coming soon</p>
    </div>
  );
}
