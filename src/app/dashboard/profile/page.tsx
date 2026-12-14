import { AdminFeedback } from "@/components/admin/feedback";
import { ProfileForm } from "@/components/dashboard/profile-form";
import { DashboardHeading } from "@/components/dashboard/dashboard-ui";
import { dashboardData, type Profile } from "@/lib/dashboard";

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ result?: string }>;
}) {
  const { result } = await searchParams;

  const { profile } = await dashboardData<{
    profile: Profile;
  }>("/api/profile");

  return (
    <section>
      <AdminFeedback result={result} />

      <DashboardHeading
        title="My profile"
        description="Update your personal information and profile photo."
      />

      <ProfileForm profile={profile} />
    </section>
  );
}
