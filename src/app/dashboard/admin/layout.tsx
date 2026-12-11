import Link from "next/link";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { getDashboardUser } from "@/lib/dashboard-user";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await getDashboardUser();

  if (user.role !== "admin") redirect("/dashboard/customer");

  return (
    <main className="site-container catalog-page grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="h-fit rounded-2xl border border-[#D9D2C2] bg-[#F8F2E6] p-4">
        <p className="px-2 pb-3 text-lg font-semibold">Admin workspace</p>

        <nav className="grid gap-1" aria-label="Admin navigation">
          <Link href="/dashboard/admin" className="rounded-lg px-2 py-2 hover:bg-white">
            Overview
          </Link>
          <Link href="/dashboard/admin/services" className="rounded-lg px-2 py-2 hover:bg-white">
            Manage services
          </Link>
          <Link href="/dashboard/admin/users" className="rounded-lg px-2 py-2 hover:bg-white">
            Manage users
          </Link>
        </nav>
      </aside>

      <div className="min-w-0">{children}</div>
      <Toaster position="top-right" richColors closeButton />
    </main>
  );
}
