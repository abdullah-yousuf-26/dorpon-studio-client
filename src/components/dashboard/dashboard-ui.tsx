import type { ReactNode } from "react";

export type DashboardIconName =
  | "home"
  | "calendar"
  | "scissors"
  | "users"
  | "wallet"
  | "user"
  | "clock"
  | "check"
  | "plus"
  | "arrow"
  | "menu"
  | "close"
  | "mail"
  | "phone"
  | "image"
  | "shield";

const paths: Record<DashboardIconName, ReactNode> = {
  home: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <rect x="14" y="14" width="7" height="7" rx="1" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 2v6M17 2v6M3 11h18M7 15h2m4 0h2" />
    </>
  ),
  scissors: (
    <>
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="m8 8 14 14M8 16 22 2" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="7" r="4" />
      <path d="M2 21v-2a7 7 0 0 1 14 0v2M17 3a4 4 0 0 1 0 8M22 21v-2a7 7 0 0 0-4-6" />
    </>
  ),
  wallet: (
    <>
      <rect x="3" y="5" width="18" height="15" rx="2" />
      <path d="M3 10h18M7 16h3" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 22v-2a8 8 0 0 1 16 0v2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l4 3" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  arrow: <path d="M4 12h15m-5-5 5 5-5 5" />,
  menu: <path d="M4 6h16M4 12h16M4 18h16" />,
  close: <path d="m6 6 12 12M18 6 6 18" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  phone: (
    <path d="M5 3h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4c0 2-2 3-4 2C9 19 5 15 3 7 2 5 3 3 5 3Z" />
  ),
  image: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="8" cy="8" r="1.5" />
      <path d="m21 16-5-5L5 21" />
    </>
  ),
  shield: (
    <>
      <path d="m12 2 8 3v6c0 7-8 11-8 11S4 18 4 11V5Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
};

/* Dashboard Icon */

export function DashboardIcon({
  name,
  size = 21,
}: {
  name: DashboardIconName;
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
      {paths[name]}
    </svg>
  );
}

/* Shared Styling */

export const dashboardPanel =
  "min-w-0 rounded-2xl border border-[#005C47]/10 bg-[#FFFDF8] p-4 shadow-sm sm:p-5";

const buttonBase =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60";

export const primaryAction =
  `${buttonBase} bg-[#005C47] text-white hover:bg-[#092C21]`;

export const accentAction =
  `${buttonBase} bg-[#FD550A] text-[#092C21] hover:bg-[#E0F354]`;

export const secondaryAction =
  `${buttonBase} border border-[#005C47]/20 bg-white text-[#005C47] hover:bg-[#E0F354] hover:border-[#E0F354]`;

export const dangerAction =
  `${buttonBase} border border-red-200 bg-red-50 text-red-700 hover:bg-red-100`;

export const dashboardField =
  "mt-2 block min-h-12 w-full rounded-xl border border-[#005C47]/15 bg-[#FCF9F2] px-4 py-3 text-base text-[#092C21] outline-none transition focus:border-[#005C47] focus:ring-2 focus:ring-[#005C47]/15";

/* Shared Page Heading */

export function DashboardHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0">

        {/* Workspace Label */}

        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#005C47]">
          Dorpon Studio / Workspace
        </p>

        {/* Updated Page Title */}

        <h1
          className="text-4xl font-normal leading-tight text-[#092C21] sm:text-5xl"
          style={{
            fontFamily: "var(--display)",
            textTransform: "capitalize",
            letterSpacing: "0.02em",
          }}
        >
          {title}
        </h1>

        {/* Page Description */}

        {description && (
          <p className="mt-2 text-sm leading-relaxed text-[#4F6055]">
            {description}
          </p>
        )}
      </div>

      {action}
    </header>
  );
}

/* Shared Status Badge */

export function StatusBadge({
  status,
}: {
  status: string;
}) {
  const value = status.toLowerCase();

  const colors =
    ["active", "confirmed", "paid", "verified"].includes(value)
      ? "bg-[#E3F1E8] text-[#005C47]"
      : ["pending", "unpaid", "unverified"].includes(value)
        ? "bg-amber-100 text-amber-800"
        : ["cancelled", "failed", "blocked"].includes(value)
          ? "bg-red-100 text-red-700"
          : "bg-gray-100 text-gray-600";

  return (
    <span
      className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${colors}`}
    >
      <span className="size-1.5 rounded-full bg-current" />

      {status}
    </span>
  );
}

/* Shared Avatar */

export function DashboardAvatar({
  name,
}: {
  name: string;
}) {
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0).toUpperCase())
    .join("");

  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#E0F354] text-sm font-bold text-[#092C21]">
      {initials || "U"}
    </span>
  );
}

/* Shared Empty State */

export function DashboardEmpty({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-44 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[#005C47]/25 bg-[#FFFDF8] p-6 text-center text-sm text-[#4F6055]">
      <span className="text-[#005C47]">
        <DashboardIcon name="calendar" size={30} />
      </span>

      {children}
    </div>
  );
}