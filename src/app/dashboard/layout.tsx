import Link from "next/link";
import type { ReactNode } from "react";
import { SignOutButton } from "@/components/session-actions";
import { getDashboardUser } from "@/lib/dashboard-user";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const user = await getDashboardUser();
  const base = "/dashboard/" + user.role;
  const isAdmin = user.role === "admin";

  const links = [
    { href: base, label: "Overview" },
    {
      href: base + "/appointments",
      label: isAdmin ? "Manage appointments" : "My appointments",
    },
    ...(isAdmin
      ? [
          { href: base + "/services", label: "Manage services" },
          { href: base + "/users", label: "Manage users" },
          { href: base + "/transactions", label: "Transactions" },
        ]
      : []),
    { href: "/dashboard/profile", label: "My profile" },
  ];

  return (
    <main className="site-container catalog-page grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="h-fit rounded-2xl border border-[#D9D2C2] bg-[#F8F2E6] p-4">
        <p className="px-2 pb-3 text-lg font-semibold">
          {isAdmin ? "Admin workspace" : "Your account"}
        </p>

        <nav className="grid gap-1" aria-label="Dashboard navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-lg px-2 py-2 hover:bg-white">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-3 px-2"><SignOutButton /></div>
      </aside>

      <div className="min-w-0">{children}</div>
    </main>
  );
}
