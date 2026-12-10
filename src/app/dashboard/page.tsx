import { redirect } from "next/navigation";
import { getDashboardUser } from "@/lib/dashboard-user";

export default async function DashboardPage() {
  const user = await getDashboardUser();
  redirect(`/dashboard/${user.role}`);
}
