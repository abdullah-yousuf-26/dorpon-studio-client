import { AuthForm } from "@/components/auth-form";
import { serviceReturnPath } from "@/lib/service-navigation";

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return <AuthForm mode="sign-up" returnTo={serviceReturnPath(next)} />;
}
