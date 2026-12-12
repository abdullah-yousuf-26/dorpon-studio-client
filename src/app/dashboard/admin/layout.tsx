import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { getDashboardUser } from "@/lib/dashboard-user";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const user = await getDashboardUser();

  if (user.role !== "admin") redirect("/dashboard/customer");

  return children;
}
