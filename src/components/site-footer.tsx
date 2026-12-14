import Link from "next/link";
import type { ReactNode } from "react";

import { studio } from "@/lib/studio";
import { catalogPath } from "@/lib/catalog";

/* =========================================
   FOOTER LINKS
========================================= */

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Browse Services", href: "/services" },
  { label: "How Booking Works", href: "/#how-it-works" },
  { label: "Sign In", href: "/sign-in" },
  { label: "Create Account", href: "/sign-up" },
];

const serviceLinks = [
  { label: "Hair Care", href: catalogPath({ q: "hair" }) },
  { label: "Skin Care", href: catalogPath({ q: "facial" }) },
  { label: "Spa & Massage", href: catalogPath({ q: "massage" }) },
  { label: "Nail Care", href: catalogPath({ q: "nail" }) },
  { label: "Makeup", href: catalogPath({ q: "makeup" }) },
];

/* =========================================
   FOOTER ICONS
========================================= */

type IconName =
  | "chevron"
  | "location"
  | "mail"
  | "clock"
  | "facebook"
  | "instagram"
  | "youtube"
  | "linkedin"
  | "heart"
  | "globe";

const icons: Record<IconName, ReactNode> = {
  chevron: <path d="m9 6 6 6-6 6" />,

  location: (
    <>
      <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),

  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),

  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l4 3" />
    </>
  ),

  facebook: (
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />
  ),

  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),

  youtube: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 5 3-5 3Z" />
    </>
  ),

  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7 10v7m0-10h.01M11 17v-7m0 3a3 3 0 0 1 6 0v4" />
    </>
  ),

  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
  ),

  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <ellipse cx="12" cy="12" rx="4" ry="9" />
      <path d="M3 12h18" />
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

function getSocialIcon(label: string): IconName {
  const name = label.toLowerCase();

  switch (name) {
    case "facebook":
      return "facebook";
    case "instagram":
      return "instagram";
    case "youtube":
      return "youtube";
    case "linkedin":
      return "linkedin";
    default:
      return "globe";
  }
}

/* =========================================
   REUSABLE FOOTER HEADING
========================================= */

function FooterHeading({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="mb-6">
      <h2
        className="text-3xl font-normal leading-tight text-[#FCF9F2]"
        style={{ fontFamily: "var(--display)" }}
      >
        {children}
      </h2>

      <div className="mt-3 h-0.5 w-16 bg-[var(--crest-yellow)]" />
    </div>
  );
}

/* =========================================
   REUSABLE FOOTER LINK
========================================= */

function FooterLink({
  label,
  href,
}: {
  label: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="
        group inline-flex min-h-10
        items-center gap-2
        text-sm leading-relaxed
        text-white/85
        transition-colors duration-300
        hover:text-[var(--crest-yellow)]
        focus-visible:outline-[var(--crest-yellow)]
      "
    >
      <span
        className="
          text-[var(--crest-yellow)]
          transition-transform duration-300
          group-hover:translate-x-1
          motion-reduce:transform-none
        "
      >
        <Icon name="chevron" size={17} />
      </span>

      {label}
    </Link>
  );
}

/* =========================================
   MAIN FOOTER
========================================= */

export function SiteFooter() {
  return (
    <footer
      className="
        bg-[var(--dorpon-dark)]
        text-[#FCF9F2]
      "
    >
      {/* ==================================
          MAIN FOOTER CONTENT
      ================================== */}

      <div
        className="
          mx-auto max-w-7xl
          px-5 py-12
          sm:px-8 sm:py-14
          lg:px-10 lg:py-16
        "
      >
        <div
          className="
            grid grid-cols-1
            gap-x-8 gap-y-10
            sm:grid-cols-2
            lg:grid-cols-[1.3fr_0.85fr_1fr_1.25fr]
            lg:gap-x-6
            xl:gap-x-8
          "
        >
          {/* ==================================
              COLUMN 1 — BRAND & SOCIAL
          ================================== */}

          <div className="min-w-0 lg:pr-5">
            {/* Dorpon Studio wordmark */}

            <Link
              href="/"
              aria-label="Dorpon Studio home"
              className="
                inline-flex flex-col
                items-start
                transition-opacity duration-300
                hover:opacity-80
                focus-visible:outline-[var(--crest-yellow)]
              "
            >
              <span
                className="
                  text-6xl font-normal
                  leading-none tracking-tight
                  sm:text-7xl
                  lg:text-6xl
                  xl:text-7xl
                "
                style={{ fontFamily: "var(--display)" }}
              >
                Dorpon
              </span>

              <span
                className="
                  mt-2 pl-1
                  text-sm font-semibold
                  tracking-[0.5em]
                  sm:text-base
                "
              >
                STUDIO
              </span>
            </Link>

            {/* Brand tagline */}

            <p
              className="
                mt-6 text-2xl italic
                text-[var(--crest-yellow)]
              "
              style={{ fontFamily: "var(--display)" }}
            >
              Look good. Feel great.
            </p>

            <div className="mt-3 h-px w-20 bg-[var(--crest-yellow)]/70" />

            <p
              className="
                mt-4 max-w-xs
                text-sm leading-7
                text-white/80
              "
            >
              Your trusted salon for premium hair,
              skin and beauty care in Dhaka.
            </p>

            {/* Social media buttons */}

            <div
              className="
                mt-6 flex flex-wrap
                items-center gap-3
              "
            >
              {studio.social.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Dorpon Studio on ${label}`}
                  title={label}
                  className="
                    flex size-11
                    items-center justify-center
                    rounded-full
                    border border-white/45
                    text-[#FCF9F2]
                    transition-all duration-300
                    hover:-translate-y-1
                    hover:border-[var(--crest-yellow)]
                    hover:bg-[var(--crest-yellow)]
                    hover:text-[var(--dorpon-dark)]
                    focus-visible:outline-[var(--crest-yellow)]
                    motion-reduce:transform-none
                  "
                >
                  <Icon
                    name={getSocialIcon(label)}
                    size={20}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* ==================================
              COLUMN 2 — QUICK LINKS
          ================================== */}

          <nav
            aria-label="Footer navigation"
            className="
              min-w-0
              lg:border-l lg:border-[var(--crest-yellow)]/25
              lg:pl-6
              xl:pl-8
            "
          >
            <FooterHeading>
              Quick Links
            </FooterHeading>

            <ul className="space-y-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>

          {/* ==================================
              COLUMN 3 — OUR SERVICES
          ================================== */}

          <nav
            aria-label="Footer service links"
            className="
              min-w-0
              lg:border-l lg:border-[var(--crest-yellow)]/25
              lg:pl-6
              xl:pl-8
            "
          >
            <FooterHeading>
              Our Services
            </FooterHeading>

            <ul className="space-y-1">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <FooterLink {...link} />
                </li>
              ))}
            </ul>
          </nav>

          {/* ==================================
              COLUMN 4 — GET IN TOUCH
          ================================== */}

          <div
            className="
              min-w-0
              lg:border-l lg:border-[var(--crest-yellow)]/25
              lg:pl-6
              xl:pl-8
            "
          >
            <FooterHeading>
              Get in Touch
            </FooterHeading>

            <address
              className="
                space-y-5 not-italic
                text-sm leading-7 text-white/85
              "
            >
              {/* Address */}

              <div className="flex items-start gap-3">
                <span className="mt-1 text-[var(--crest-yellow)]">
                  <Icon name="location" />
                </span>

                <p>{studio.address}</p>
              </div>

              {/* Email */}

              <div className="flex items-start gap-3">
                <span className="mt-1 text-[var(--crest-yellow)]">
                  <Icon name="mail" />
                </span>

                <a
                  href={`mailto:${studio.email}`}
                  className="
                    min-w-0 wrap-anywhere
                    transition-colors duration-300
                    hover:text-[var(--crest-yellow)]
                    focus-visible:outline-[var(--crest-yellow)]
                  "
                >
                  {studio.email}
                </a>
              </div>

              {/* Opening hours */}

              <div className="flex items-start gap-3">
                <span className="mt-1 text-[var(--crest-yellow)]">
                  <Icon name="clock" />
                </span>

                <p>{studio.hours}</p>
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* ==================================
          BOTTOM COPYRIGHT BAR
      ================================== */}

      <div className="border-t border-[var(--crest-yellow)]/50">
        <div
          className="
            mx-auto flex max-w-7xl
            flex-col items-center
            justify-between gap-3
            px-5 py-6
            text-center text-sm text-white/80
            sm:px-8
            md:flex-row md:text-left
            lg:px-10
          "
        >
          <p>
            © {new Date().getFullYear()} {studio.name}.
            {" "}All rights reserved.
          </p>

          <div
            className="
              flex flex-wrap
              items-center justify-center gap-2
            "
          >
            <span>Designed &amp; Developed by</span>

            <Link
              href="/"
              className="
                font-semibold
                text-[var(--crest-yellow)]
                transition-colors duration-300
                hover:text-white
                focus-visible:outline-[var(--crest-yellow)]
              "
            >
              Dorpon Studio
            </Link>

            <span className="text-[var(--crest-yellow)]">
              <Icon name="heart" size={19} />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}