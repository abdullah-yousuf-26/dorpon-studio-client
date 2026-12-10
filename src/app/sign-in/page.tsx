import { AuthForm } from "@/components/auth-form";

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const { reason } = await searchParams;
  const error = reason === "blocked"
    ? "This account cannot access the dashboard. Sign in with a different account."
    : reason === "google" ? "Google sign-in could not finish. Please try again." : "";

  return <AuthForm mode="sign-in" initialError={error} />;
}
