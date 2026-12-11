import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { SignOutButton } from "@/components/session-actions";
import { getDashboardUser } from "@/lib/dashboard-user";

export default async function RoleDashboardPage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;

  if (role !== "admin" && role !== "customer") notFound();

  const user = await getDashboardUser();

  if (user.role !== role) redirect(`/dashboard/${user.role}`);

  return (
    <main className="min-h-[65vh] bg-[#F8F2E6] p-6 text-[#092C21]">
      <section className="mx-auto max-w-3xl rounded-3xl border border-[#B8893D]/40 bg-white p-6 sm:p-10">
        <Link href="/" className="text-sm font-semibold underline underline-offset-4">
          Dorpon Studio
        </Link>

        <h1 className="mt-5 text-3xl font-semibold">
          {role === "admin" ? "Admin dashboard" : "Customer dashboard"}
        </h1>

        <p className="mt-3">Welcome, {user.name}.</p>
        <p className="mb-6 mt-1 text-sm">{user.email}</p>

        {role === "admin" && (
          <nav className="mb-6 flex flex-wrap gap-3" aria-label="Admin tools">
            <Link href="/dashboard/admin/services" className="button button-primary">
              Manage services
            </Link>
            <Link href="/dashboard/admin/users" className="button button-outline">
              Manage users
            </Link>
          </nav>
        )}

        <SignOutButton />
      </section>
    </main>
  );
}
