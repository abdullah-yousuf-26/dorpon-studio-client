import { AuthForm } from "@/components/auth-form";
import { serviceReturnPath } from "@/lib/service-navigation";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string; next?: string }>;
}) {
  const { reason, next } = await searchParams;

  const error =
    reason === "blocked"
      ? "This account cannot access Dorpon Studio’s protected services."
      : reason === "google"
        ? "Google sign-in could not finish. Please try again."
        : "";

  return (
    <AuthForm
      mode="sign-in"
      initialError={error}
      returnTo={serviceReturnPath(next)}
    />
  );
}
