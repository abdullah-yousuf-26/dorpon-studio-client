"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { authClient } from "@/lib/auth-client";
import { authPath } from "@/lib/service-navigation";

const fieldClass =
  "mt-1 block w-full rounded-xl border border-[#092C21]/25 px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#092C21]";

type AuthFormProps = {
  mode: "sign-in" | "sign-up";
  initialError?: string;
  returnTo?: string;
};

export function AuthForm({ mode, initialError = "", returnTo }: AuthFormProps) {
  const isSignUp = mode === "sign-up";
  const destination = returnTo ?? "/dashboard";
  const [error, setError] = useState(initialError);
  const [pending, setPending] = useState<"email" | "google" | null>(null);

  async function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const fields = new FormData(event.currentTarget);
    const email = String(fields.get("email") ?? "");
    const password = String(fields.get("password") ?? "");

    setError("");
    setPending("email");

    try {
      const result = isSignUp
        ? await authClient.signUp.email({
            name: String(fields.get("name") ?? "").trim(),
            image: String(fields.get("image") ?? "").trim(),
            email,
            password,
          })
        : await authClient.signIn.email({ email, password });

      if (result.error) {
        setError(result.error.message ?? "Please check your details and try again.");
        return;
      }

      window.location.replace(destination);
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setPending(null);
    }
  }

  async function signInWithGoogle() {
    setError("");
    setPending("google");

    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: destination,
        errorCallbackURL: authPath("/sign-in", returnTo, "google"),
      });

      if (result.error) {
        setError(result.error.message ?? "Google sign-in could not start.");
      }
    } catch {
      setError("Could not reach Google sign-in. Please try again.");
    } finally {
      setPending(null);
    }
  }

  return (
    <main className="grid min-h-[65vh] place-items-center bg-[#F8F2E6] p-5 text-[#092C21]">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-[#B8893D]/40 bg-white shadow-sm md:grid-cols-2">
        <div className="hidden place-items-center bg-[#F8F2E6] p-6 md:grid">
          <Image
            src="/dorpon-logo.png"
            width={1536}
            height={1024}
            sizes="420px"
            alt="Dorpon Studio salon emblem"
            className="h-auto w-full"
          />
        </div>

        <section className="p-6 sm:p-9">
          <Link href="/" className="text-sm font-semibold underline underline-offset-4">
            Dorpon Studio
          </Link>

          <h1 className="my-5 text-3xl font-semibold tracking-tight">
            {isSignUp ? "Create your account" : "Sign in"}
          </h1>

          <form onSubmit={submitEmail} className="space-y-4">
            {isSignUp && (
              <label className="block text-sm font-medium">
                Full name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  className={fieldClass}
                />
              </label>
            )}

            <label className="block text-sm font-medium">
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className={fieldClass}
              />
            </label>

            <label className="block text-sm font-medium">
              Password
              <input
                name="password"
                type="password"
                required
                autoComplete={isSignUp ? "new-password" : "current-password"}
                minLength={isSignUp ? 6 : undefined}
                maxLength={128}
                className={fieldClass}
              />
              {isSignUp && (
                <span className="mt-1 block text-xs">
                  Use at least 6 characters with an uppercase and a lowercase letter.
                </span>
              )}
            </label>

            {isSignUp && (
              <label className="block text-sm font-medium">
                Profile image URL
                <input
                  name="image"
                  type="url"
                  placeholder="https://"
                  required
                  maxLength={2048}
                  className={fieldClass}
                />
              </label>
            )}

            {error && <p role="alert" className="text-sm text-red-800">{error}</p>}

            <button
              type="submit"
              disabled={pending !== null}
              className="w-full rounded-xl bg-[#092C21] px-4 py-3 font-semibold text-white hover:bg-[#164739] disabled:opacity-60"
            >
              {pending === "email" ? "Please wait…" : isSignUp ? "Create account" : "Sign in"}
            </button>
          </form>

          <button
            type="button"
            onClick={signInWithGoogle}
            disabled={pending !== null}
            className="mt-3 w-full rounded-xl border border-[#092C21]/30 px-4 py-3 font-semibold hover:bg-[#F8F2E6] disabled:opacity-60"
          >
            {pending === "google" ? "Opening Google…" : "Continue with Google"}
          </button>

          <p className="mt-5 text-sm">
            {isSignUp ? "Already have an account? " : "New to Dorpon Studio? "}
            <Link
              href={authPath(isSignUp ? "/sign-in" : "/sign-up", returnTo)}
              className="font-semibold underline underline-offset-4"
            >
              {isSignUp ? "Sign in" : "Create an account"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
