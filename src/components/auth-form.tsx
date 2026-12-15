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

import {
  ImageUpload,
  fileToDataUrl,
  type ImageSelection,
} from "@/components/image-upload";

/* Authentication Artwork */

const AUTH_IMAGES = {
  "sign-in": "/auth/login.webp",
  "sign-up": "/auth/signup.webp",
};

/* Shared Tailwind Styles */

const fieldClass = `
  block min-h-12 w-full rounded-xl
  border border-[#092C21]/20
  bg-[#FCF9F2] px-4 py-3
  text-base text-[#092C21]
  outline-none transition duration-300
  focus:border-[#005C47]
  focus:ring-2 focus:ring-[#005C47]/15
`;

const primaryButtonClass = `
  flex min-h-12 w-full cursor-pointer
  items-center justify-center gap-3
  rounded-xl bg-[#005C47]
  px-5 py-3 font-semibold text-white
  transition duration-300
  hover:bg-[#E0F354] hover:text-[#092C21]
  disabled:cursor-not-allowed
  disabled:opacity-60
`;

/* Icons */

type IconName =
  | "user"
  | "mail"
  | "lock"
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
      <path d="M8 10V6a4 4 0 0 1 8 0v4M12 15v3" />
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
      <path d="M6 6C3.5 8.3 2 12 2 12s3.5 7 10 7a10 10 0 0 0 5-1.5" />
      <path d="M10 5.1 12 5c6.5 0 10 7 10 7a18 18 0 0 1-3 4" />
    </>
  ),

  arrow: (
    <path d="M4 12h15m-5-5 5 5-5 5" />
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

/* Google Icon */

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

/* Reusable Field Label */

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
        text-sm font-semibold text-[#092C21]
      "
    >
      <span className="text-[#005C47]">
        <Icon name={icon} size={19} />
      </span>

      {children}
    </label>
  );
}

/* Authentication Image Panel */

function AuthArtwork({
  imageSrc,
  isSignUp,
}: {
  imageSrc: string;
  isSignUp: boolean;
}) {
  const [failedImage, setFailedImage] =
    useState<string | null>(null);

  const showImage =
    Boolean(imageSrc) && failedImage !== imageSrc;

  return (
    <div
      className={`
        relative order-2 flex min-h-52
        items-center justify-center
        overflow-hidden bg-[#092C21]
        p-8 text-white
        md:min-h-full md:p-10
        ${isSignUp ? "md:order-1" : "md:order-2"}
      `}
    >
      {showImage ? (
        <Image
          src={imageSrc}
          alt="Dorpon Studio artwork"
          fill
          sizes="(max-width: 767px) 100vw, 500px"
          className="object-cover object-center"
          preload
          onError={() => setFailedImage(imageSrc)}
        />
      ) : (
        <div
          className="
            flex w-full max-w-sm flex-col
            items-center rounded-2xl
            border border-dashed border-white/25
            px-5 py-10 text-center md:py-20
          "
        >
          <Icon name="image" size={32} />

          <span
            className="mt-6 text-6xl leading-none"
            style={{ fontFamily: "var(--display)" }}
          >
            Dorpon
          </span>

          <span
            className="
              mt-3 text-sm font-semibold
              tracking-[0.5em] text-[#E0F354]
            "
          >
            STUDIO
          </span>

          <p
            className="mt-7 text-2xl italic text-[#E0F354]"
            style={{ fontFamily: "var(--display)" }}
          >
            Look good. Feel great.
          </p>

          <div className="mt-5 h-px w-16 bg-[#E0F354]" />

          <p className="mt-6 text-xs text-white/60">
            Image placeholder
          </p>
        </div>
      )}
    </div>
  );
}

/* Authentication Form Props */

type AuthFormProps = {
  mode: "sign-in" | "sign-up";
  initialError?: string;
  returnTo?: string;
};

/* Authentication Form */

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

  const [photo, setPhoto] =
    useState<ImageSelection>({
      file: null,
      remove: false,
    });

  /* Email Authentication */

  async function submitEmail(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (pending) return;

    const fields = new FormData(event.currentTarget);

    const email = String(
      fields.get("email") ?? ""
    ).trim();

    const password = String(
      fields.get("password") ?? ""
    );

    const name = String(
      fields.get("name") ?? ""
    ).trim();

    setError("");

    if (isSignUp) {
      if (
        password.length < 6 ||
        !/[A-Z]/.test(password) ||
        !/[a-z]/.test(password)
      ) {
        setError(
          "Use at least 6 characters with an uppercase and a lowercase letter."
        );
        return;
      }

      if (!photo.file) {
        setError("Please select your profile photo.");
        return;
      }
    }

    setPending("email");

    try {
      const result = isSignUp
        ? await authClient.signUp.email({
            name,
            email,
            password,
            image: await fileToDataUrl(photo.file!),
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
        "Could not complete authentication. Please try again."
      );
    } finally {
      setPending(null);
    }
  }

  /* Google Authentication */

  async function signInWithGoogle() {
    if (pending) return;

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
        grid min-h-[75vh] place-items-center
        bg-[#F8F2E6] px-4 py-8
        text-[#092C21]
        sm:px-6 sm:py-12 lg:py-16
      "
    >
      <div
        className={`
          grid w-full max-w-5xl
          overflow-hidden rounded-3xl
          border border-[#092C21]/10
          bg-[#FCF9F2]
          shadow-[0_15px_50px_rgba(9,44,33,0.1)]
          ${
            isSignUp
              ? "md:grid-cols-[1fr_1.15fr]"
              : "md:grid-cols-[1.15fr_1fr]"
          }
        `}
      >
        {/* Image Panel */}

        <AuthArtwork
          imageSrc={AUTH_IMAGES[mode]}
          isSignUp={isSignUp}
        />

        {/* Form Panel */}

        <section
          aria-labelledby="auth-heading"
          className={`
            order-1 flex min-w-0 flex-col
            justify-center px-5 py-8
            sm:px-10 sm:py-10
            lg:px-12 lg:py-12
            ${isSignUp ? "md:order-2" : "md:order-1"}
          `}
        >
          {/* Form Heading */}

          <div className="mb-8 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px flex-1 bg-[#005C47]/40" />

              <Link
                href="/"
                className="
                  whitespace-nowrap text-xs
                  font-bold uppercase tracking-widest
                  text-[#005C47] sm:text-sm
                "
              >
                Dorpon Studio
              </Link>

              <span className="h-px flex-1 bg-[#005C47]/40" />
            </div>

            <h1
              id="auth-heading"
              className="
                mt-4 text-4xl font-normal
                leading-none tracking-tight
                sm:text-5xl
              "
              style={{ fontFamily: "var(--display)" }}
            >
              {isSignUp
                ? "Create your account"
                : "Sign in"}
            </h1>
          </div>

          {/* Email and Password Form */}

          <form
            onSubmit={submitEmail}
            className="space-y-5"
            aria-busy={pending === "email"}
          >
            {/* Full Name */}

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
                  autoComplete={
                    isSignUp
                      ? "new-password"
                      : "current-password"
                  }
                  required
                  minLength={isSignUp ? 6 : undefined}
                  maxLength={128}
                  className={`${fieldClass} pr-14`}
                  aria-describedby={
                    isSignUp
                      ? "password-requirements"
                      : undefined
                  }
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword((value) => !value)
                  }
                  className="
                    absolute inset-y-0 right-2
                    flex w-10 cursor-pointer
                    items-center justify-center
                    text-[#005C47]
                    transition-colors
                    hover:text-[#FD550A]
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

              {isSignUp && (
                <div
                  id="password-requirements"
                  className="
                    mt-2 flex items-start gap-2
                    text-xs leading-relaxed
                    text-[#4F6055]
                  "
                >
                  <Icon name="info" size={15} />

                  <span>
                    Use at least 6 characters with
                    an uppercase and a lowercase letter.
                  </span>
                </div>
              )}
            </div>

            {/* Direct Profile Photo Upload */}

            {isSignUp && (
              <ImageUpload
                selection={photo}
                onChange={setPhoto}
                required
                disabled={pending !== null}
              />
            )}

            {/* Error Message */}

            {error && (
              <div
                role="alert"
                className="
                  rounded-xl border border-red-200
                  bg-red-50 px-4 py-3
                  text-sm text-red-800
                "
              >
                {error}
              </div>
            )}

            {/* Submit Button */}

            <button
              type="submit"
              disabled={pending !== null}
              className={primaryButtonClass}
            >
              {pending === "email" ? (
                <>
                  <span
                    className="
                      size-4 animate-spin rounded-full
                      border-2 border-current
                      border-t-transparent
                    "
                    aria-hidden="true"
                  />

                  {isSignUp
                    ? "Creating account..."
                    : "Signing in..."}
                </>
              ) : (
                <>
                  {isSignUp
                    ? "Create account"
                    : "Sign in"}

                  <Icon name="arrow" />
                </>
              )}
            </button>
          </form>

          {/* Divider */}

          <div className="my-5 flex items-center gap-4">
            <span className="h-px flex-1 bg-[#092C21]/15" />

            <span className="whitespace-nowrap text-sm text-[#4F6055]">
              Or continue with
            </span>

            <span className="h-px flex-1 bg-[#092C21]/15" />
          </div>

          {/* Continue With Google */}

          <button
            type="button"
            onClick={signInWithGoogle}
            disabled={pending !== null}
            className="
              flex min-h-12 w-full cursor-pointer
              items-center justify-center gap-3
              rounded-xl border border-[#092C21]/15
              bg-[#FCF9F2] px-4 py-3
              text-sm font-semibold shadow-sm
              transition duration-300
              hover:border-[#005C47]
              hover:bg-white hover:shadow-md
              disabled:cursor-not-allowed
              disabled:opacity-60
            "
          >
            <GoogleIcon />

            {pending === "google"
              ? "Opening Google..."
              : "Continue with Google"}
          </button>

          {/* Switch Between Login and Registration */}

          <p className="mt-6 text-center text-sm leading-relaxed text-[#4F6055]">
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
                font-bold text-[#005C47]
                underline underline-offset-4
                transition-colors
                hover:text-[#FD550A]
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
