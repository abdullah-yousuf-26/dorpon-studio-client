"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { authClient } from "@/lib/auth-client";
import { authPath } from "@/lib/service-navigation";

/* =========================================
   IMAGE PLACEHOLDERS

   Add your image paths here later.
========================================= */

const AUTH_IMAGES = {
  "sign-in": "",
  "sign-up": "",
};

/* =========================================
   SHARED STYLES
========================================= */

const fieldClass = `
  block w-full min-h-12 rounded-xl
  border border-[var(--ink)]/20
  bg-[var(--cream)]
  px-4 py-3 text-base
  text-[var(--ink)]
  placeholder:text-gray-500
  outline-none
  transition duration-300
  focus:border-[var(--forest-green)]
  focus:ring-2 focus:ring-[var(--forest-green)]/15
`;

const primaryButtonClass = `
  flex w-full min-h-12
  items-center justify-center gap-3
  rounded-xl
  bg-[var(--forest-green)]
  px-5 py-3
  font-semibold text-white
  shadow-sm
  transition duration-300
  hover:bg-[var(--crest-yellow)]
  hover:text-[var(--ink)]
  hover:shadow-md
  disabled:cursor-not-allowed
  disabled:opacity-60
`;

/* =========================================
   ICONS
========================================= */

type IconName =
  | "user"
  | "mail"
  | "lock"
  | "link"
  | "eye"
  | "eye-off"
  | "arrow"
  | "image"
  | "info";

const icons: Record<IconName, ReactNode> = {
  user: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 22v-2a8 8 0 0 1 16 0v2Z" />
    </>
  ),

  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),

  lock: (
    <>
      <rect x="5" y="10" width="14" height="12" rx="2" />
      <path d="M8 10V6a4 4 0 0 1 8 0v4" />
      <path d="M12 15v3" />
    </>
  ),

  link: (
    <>
      <path d="M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2" />
      <path d="M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2" />
    </>
  ),

  eye: (
    <>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),

  "eye-off": (
    <>
      <path d="M3 3 21 21" />
      <path d="M10.6 5.1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-3 4" />
      <path d="M6 6C3.5 8.3 2 12 2 12s3.5 7 10 7a10 10 0 0 0 5-1.5" />
      <path d="M10 10a3 3 0 0 0 4 4" />
    </>
  ),

  arrow: (
    <>
      <path d="M4 12h15" />
      <path d="m14 7 5 5-5 5" />
    </>
  ),

  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8" cy="8" r="1.5" />
      <path d="m21 16-5-5L5 21" />
    </>
  ),

  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
};

function Icon({
  name,
  size = 20,
}: {
  name: IconName;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

/* =========================================
   GOOGLE ICON
========================================= */

function GoogleIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 48 48"
      className="shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.2 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
      />

      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.76 7.18l7.73 6C44.42 38.04 46.98 31.86 46.98 24.55Z"
      />

      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.6.28-3.14.78-4.59l-7.98-6.19A24 24 0 0 0 0 24c0 3.87.93 7.53 2.55 10.78l7.98-6.19Z"
      />

      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
      />
    </svg>
  );
}

/* =========================================
   REUSABLE FIELD LABEL
========================================= */

function FieldLabel({
  icon,
  children,
  htmlFor,
}: {
  icon: IconName;
  children: ReactNode;
  htmlFor: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className="
        mb-2 flex items-center gap-2.5
        text-sm font-semibold
        text-[var(--ink)]
      "
    >
      <span className="text-[var(--forest-green)]">
        <Icon name={icon} size={19} />
      </span>

      {children}
    </label>
  );
}

/* =========================================
   IMAGE PANEL
========================================= */

function AuthArtwork({
  imageSrc,
  isSignUp,
}: {
  imageSrc: string;
  isSignUp: boolean;
}) {
  return (
    <div
      className={`
        relative order-2
        flex min-h-52
        items-center justify-center
        overflow-hidden
        bg-[var(--ink)]
        p-8 text-white

        md:min-h-full md:p-10

        ${isSignUp ? "md:order-1" : "md:order-2"}
      `}
    >
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt="Dorpon Studio brand artwork"
          fill
          sizes="(max-width: 767px) 100vw, 500px"
          className="object-cover object-center"
        />
      ) : (
        /* Placeholder until your image is added */

        <div
          className="
            flex w-full max-w-sm
            flex-col items-center
            rounded-2xl
            border border-dashed border-white/25
            px-5 py-10 text-center
            md:py-20
          "
        >
          <Icon name="image" size={32} />

          <span
            className="mt-6 text-6xl leading-none"
            style={{
              fontFamily: "var(--display)",
            }}
          >
            Dorpon
          </span>

          <span
            className="
              mt-3 text-sm font-semibold
              tracking-[0.5em]
              text-[var(--crest-yellow)]
            "
          >
            STUDIO
          </span>

          <p
            className="
              mt-7 text-2xl italic
              text-[var(--crest-yellow)]
            "
            style={{
              fontFamily: "var(--display)",
            }}
          >
            Look good. Feel great.
          </p>

          <div
            className="
              mt-5 h-px w-16
              bg-[var(--crest-yellow)]
            "
          />

          <p
            className="
              mt-6 text-xs
              tracking-wide text-white/60
            "
          >
            Image placeholder
          </p>
        </div>
      )}
    </div>
  );
}

/* =========================================
   AUTH FORM PROPS
========================================= */

type AuthFormProps = {
  mode: "sign-in" | "sign-up";
  initialError?: string;
  returnTo?: string;
};

/* =========================================
   MAIN AUTH COMPONENT
========================================= */

export function AuthForm({
  mode,
  initialError = "",
  returnTo,
}: AuthFormProps) {
  const isSignUp = mode === "sign-up";

  const destination = returnTo ?? "/dashboard";

  const [error, setError] = useState(initialError);

  const [pending, setPending] = useState<
    "email" | "google" | null
  >(null);

  const [showPassword, setShowPassword] =
    useState(false);

  /* =======================================
     EMAIL AUTHENTICATION
  ======================================= */

  async function submitEmail(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const fields = new FormData(event.currentTarget);

    const email = String(
      fields.get("email") ?? ""
    );

    const password = String(
      fields.get("password") ?? ""
    );

    setError("");
    setPending("email");

    try {
      const result = isSignUp
        ? await authClient.signUp.email({
            name: String(
              fields.get("name") ?? ""
            ).trim(),

            image: String(
              fields.get("image") ?? ""
            ).trim(),

            email,
            password,
          })
        : await authClient.signIn.email({
            email,
            password,
          });

      if (result.error) {
        setError(
          result.error.message ??
            "Please check your details and try again."
        );

        return;
      }

      window.location.replace(destination);
    } catch {
      setError(
        "Could not reach the server. Please try again."
      );
    } finally {
      setPending(null);
    }
  }

  /* =======================================
     GOOGLE AUTHENTICATION
  ======================================= */

  async function signInWithGoogle() {
    setError("");
    setPending("google");

    try {
      const result =
        await authClient.signIn.social({
          provider: "google",

          callbackURL: destination,

          errorCallbackURL: authPath(
            "/sign-in",
            returnTo,
            "google"
          ),
        });

      if (result.error) {
        setError(
          result.error.message ??
            "Google sign-in could not start."
        );
      }
    } catch {
      setError(
        "Could not reach Google sign-in. Please try again."
      );
    } finally {
      setPending(null);
    }
  }

  return (
    <main
      className="
        grid min-h-[75vh]
        place-items-center
        bg-[var(--paper)]
        px-4 py-8
        text-[var(--ink)]
        sm:px-6 sm:py-12
        lg:py-16
      "
    >
      <div
        className={`
          grid w-full max-w-5xl
          overflow-hidden rounded-3xl
          border border-[var(--ink)]/10
          bg-[var(--cream)]
          shadow-[0_15px_50px_rgba(9,44,33,0.1)]

          ${
            isSignUp
              ? "md:grid-cols-[1fr_1.15fr]"
              : "md:grid-cols-[1.15fr_1fr]"
          }
        `}
      >
        {/* ==================================
            IMAGE PANEL
        ================================== */}

        <AuthArtwork
          imageSrc={AUTH_IMAGES[mode]}
          isSignUp={isSignUp}
        />

        {/* ==================================
            FORM PANEL
        ================================== */}

        <section
          className={`
            order-1 flex min-w-0
            flex-col justify-center

            px-5 py-8
            sm:px-10 sm:py-10
            lg:px-12 lg:py-12

            ${isSignUp ? "md:order-2" : "md:order-1"}
          `}
          aria-labelledby="auth-heading"
        >
          {/* Brand heading */}

          <div className="mb-8 text-center">
            <div
              className="
                flex items-center
                justify-center gap-3
              "
            >
              <span
                className="
                  h-px flex-1
                  bg-[var(--forest-green)]/40
                "
              />

              <Link
                href="/"
                className="
                  whitespace-nowrap
                  text-xs font-bold uppercase
                  tracking-widest
                  text-[var(--forest-green)]
                  transition-colors
                  hover:text-[var(--ink)]
                  sm:text-sm
                "
              >
                Dorpon Studio
              </Link>

              <span
                className="
                  h-px flex-1
                  bg-[var(--forest-green)]/40
                "
              />
            </div>

            <h1
              id="auth-heading"
              className="
                mt-4 text-4xl
                font-normal leading-none
                tracking-tight
                text-[var(--ink)]
                sm:text-5xl
              "
              style={{
                fontFamily: "var(--display)",
              }}
            >
              {isSignUp
                ? "Create your account"
                : "Sign in"}
            </h1>
          </div>

          {/* ==================================
              EMAIL FORM
          ================================== */}

          <form
            onSubmit={submitEmail}
            className="space-y-5"
            aria-busy={pending === "email"}
          >
            {/* Full name — sign up only */}

            {isSignUp && (
              <div>
                <FieldLabel
                  icon="user"
                  htmlFor="auth-name"
                >
                  Full name
                </FieldLabel>

                <input
                  id="auth-name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  className={fieldClass}
                />
              </div>
            )}

            {/* Email */}

            <div>
              <FieldLabel
                icon="mail"
                htmlFor="auth-email"
              >
                Email
              </FieldLabel>

              <input
                id="auth-email"
                name="email"
                type="email"
                placeholder={
                  isSignUp
                    ? "you@example.com"
                    : "Enter your email address"
                }
                autoComplete="email"
                required
                className={fieldClass}
              />
            </div>

            {/* Password */}

            <div>
              <FieldLabel
                icon="lock"
                htmlFor="auth-password"
              >
                Password
              </FieldLabel>

              <div className="relative">
                <input
                  id="auth-password"
                  name="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder={
                    isSignUp
                      ? "Create a password"
                      : "Enter your password"
                  }
                  required
                  autoComplete={
                    isSignUp
                      ? "new-password"
                      : "current-password"
                  }
                  minLength={
                    isSignUp ? 6 : undefined
                  }
                  maxLength={128}
                  aria-describedby={
                    isSignUp
                      ? "password-requirements"
                      : undefined
                  }
                  className={`${fieldClass} pr-14`}
                />

                {/* Show / hide password */}

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      (previous) => !previous
                    )
                  }
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  className="
                    absolute inset-y-0 right-2
                    flex w-10 cursor-pointer
                    items-center justify-center
                    rounded-lg
                    text-[var(--forest-green)]
                    transition-colors
                    hover:text-[var(--mandarin-orange)]
                  "
                >
                  <Icon
                    name={
                      showPassword
                        ? "eye"
                        : "eye-off"
                    }
                    size={21}
                  />
                </button>
              </div>

              {/* Existing password requirements */}

              {isSignUp && (
                <div
                  id="password-requirements"
                  className="
                    mt-2 flex items-start gap-2
                    text-xs leading-relaxed
                    text-[var(--muted)]
                  "
                >
                  <Icon name="info" size={15} />

                  <span>
                    Use at least 6 characters with
                    an uppercase and a lowercase
                    letter.
                  </span>
                </div>
              )}
            </div>

            {/* Profile image URL — sign up only */}

            {isSignUp && (
              <div>
                <FieldLabel
                  icon="link"
                  htmlFor="auth-image"
                >
                  Profile image URL
                </FieldLabel>

                <input
                  id="auth-image"
                  name="image"
                  type="url"
                  placeholder="https://"
                  autoComplete="url"
                  required
                  maxLength={2048}
                  className={fieldClass}
                />
              </div>
            )}

            {/* Authentication error */}

            {error && (
              <div
                role="alert"
                className="
                  rounded-xl
                  border border-red-200
                  bg-red-50 px-4 py-3
                  text-sm leading-relaxed
                  text-red-800
                "
              >
                {error}
              </div>
            )}

            {/* Submit button */}

            <button
              type="submit"
              disabled={pending !== null}
              className={primaryButtonClass}
            >
              {pending === "email" ? (
                <>
                  <span
                    className="
                      size-4 animate-spin
                      rounded-full border-2
                      border-current
                      border-t-transparent
                    "
                    aria-hidden="true"
                  />

                  Please wait...
                </>
              ) : (
                <>
                  {isSignUp
                    ? "Create account"
                    : "Sign in"}

                  <Icon name="arrow" size={20} />
                </>
              )}
            </button>
          </form>

          {/* ==================================
              DIVIDER
          ================================== */}

          <div
            className="
              my-5 flex items-center gap-4
            "
          >
            <span
              className="
                h-px flex-1
                bg-[var(--ink)]/15
              "
            />

            <span
              className="
                whitespace-nowrap text-sm
                text-[var(--muted)]
              "
            >
              Or continue with
            </span>

            <span
              className="
                h-px flex-1
                bg-[var(--ink)]/15
              "
            />
          </div>

          {/* ==================================
              GOOGLE BUTTON
          ================================== */}

          <button
            type="button"
            onClick={signInWithGoogle}
            disabled={pending !== null}
            className="
              flex min-h-12 w-full
              cursor-pointer items-center
              justify-center gap-3
              rounded-xl
              border border-[var(--ink)]/15
              bg-[var(--cream)]
              px-4 py-3
              text-sm font-semibold
              text-[var(--ink)]
              shadow-sm
              transition duration-300
              hover:border-[var(--forest-green)]
              hover:bg-white
              hover:shadow-md
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            <GoogleIcon />

            {pending === "google"
              ? "Opening Google..."
              : "Continue with Google"}
          </button>

          {/* ==================================
              SWITCH AUTH MODE
          ================================== */}

          <p
            className="
              mt-6 text-center
              text-sm leading-relaxed
              text-[var(--muted)]
            "
          >
            {isSignUp
              ? "Already have an account? "
              : "New to Dorpon Studio? "}

            <Link
              href={authPath(
                isSignUp
                  ? "/sign-in"
                  : "/sign-up",
                returnTo
              )}
              className="
                font-bold
                text-[var(--forest-green)]
                underline underline-offset-4
                transition-colors
                hover:text-[var(--mandarin-orange)]
              "
            >
              {isSignUp
                ? "Sign in"
                : "Create an account"}
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
