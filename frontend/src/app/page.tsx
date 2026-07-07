import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-2xl font-bold">Rent Management System</h1>
      <Link
        href="/landlord"
        className="text-sm font-medium text-primary underline-offset-4 hover:underline"
      >
        Go to Landlord Dashboard
      </Link>
    </main>
  );
}
