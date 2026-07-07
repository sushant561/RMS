import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings | Rent Management System",
};

export default function SettingsPage() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-semibold tracking-tight">Settings</h2>
      <p className="mt-2 text-sm text-muted-foreground">Coming soon</p>
    </div>
  );
}
