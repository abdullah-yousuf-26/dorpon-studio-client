import { AdminFeedback } from "@/components/admin/feedback";
import { ProfileForm } from "@/components/dashboard/profile-form";
import { dashboardData, type Profile } from "@/lib/dashboard";

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ result?: string }>;
}) {
  const { result } = await searchParams;
  const { profile } = await dashboardData<{ profile: Profile }>("/api/profile");

  return (
    <section>
      <AdminFeedback result={result} />

      <header className="page-heading">
        <h1>My profile</h1>
        <p>Update your contact details and profile photo.</p>
      </header>

      <ProfileForm profile={profile} />
    </section>
  );
}
