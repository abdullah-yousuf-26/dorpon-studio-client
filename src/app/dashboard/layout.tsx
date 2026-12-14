import type { ReactNode } from "react";

import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar";
import { getDashboardUser } from "@/lib/dashboard-user";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await getDashboardUser();

  return (
    <main className="min-h-[75vh] bg-[#FCF9F2]">
      <div className="mx-auto grid max-w-[1500px] gap-6 px-4 py-6 sm:px-6 sm:py-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8 lg:px-8 xl:px-12">

        {/* Shared responsive sidebar */}

        <DashboardSidebar user={user} />

        {/* Dashboard page content */}

        <div className="min-w-0">
          {children}
        </div>

      </div>
    </main>
  );
}
