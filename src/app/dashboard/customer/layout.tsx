import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getDashboardUser } from "@/lib/dashboard-user";

export default async function CustomerLayout({ children }: { children: ReactNode }) {
  const user = await getDashboardUser();

  if (user.role !== "customer") redirect("/dashboard/admin");

  return children;
}
