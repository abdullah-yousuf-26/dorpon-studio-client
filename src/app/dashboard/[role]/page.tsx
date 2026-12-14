import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import {
  dashboardData,
  type AppointmentSummary,
} from "@/lib/dashboard";

import { getDashboardUser } from "@/lib/dashboard-user";

import {
  DashboardHeading,
  DashboardIcon,
  accentAction,
  dashboardPanel,
  type DashboardIconName,
} from "@/components/dashboard/dashboard-ui";

type StatCard = {
  label: string;
  value?: number;
  icon: DashboardIconName;
  color: string;
};

export default async function RoleDashboardPage({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;

  if (role !== "customer" && role !== "admin") {
    notFound();
  }

  const user = await getDashboardUser();

  if (user.role !== role) {
    redirect(`/dashboard/${user.role}`);
  }

  const stats = await dashboardData<AppointmentSummary>(
    "/api/appointments/summary"
  );

  const isAdmin = role === "admin";
  const base = `/dashboard/${role}`;

  const cards: StatCard[] = [
    {
      label: "Appointment requests",
      value: stats.total,
      icon: "calendar",
      color: "bg-[#E3F1E8] text-[#005C47]",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: "clock",
      color: "bg-amber-100 text-amber-700",
    },
    {
      label: "Confirmed",
      value: stats.confirmed,
      icon: "check",
      color: "bg-[#E0F354] text-[#092C21]",
    },
  ];

  if (isAdmin) {
    cards.push(
      {
        label: "Registered customers",
        value: stats.customers,
        icon: "users",
        color: "bg-[#E3F1E8] text-[#005C47]",
      },
      {
        label: "Active services",
        value: stats.activeServices,
        icon: "scissors",
        color: "bg-[#E0F354] text-[#092C21]",
      },
      {
        label: "Successful payments",
        value: stats.paid,
        icon: "wallet",
        color: "bg-[#E3F1E8] text-[#005C47]",
      }
    );
  } else {
    cards.push({
      label: "Cancelled",
      value: stats.cancelled,
      icon: "close",
      color: "bg-red-100 text-red-700",
    });
  }

  const quickActions: {
    title: string;
    description: string;
    href: string;
    icon: DashboardIconName;
  }[] = isAdmin
    ? [
        {
          title: "Add a service",
          description: "Expand your salon catalog.",
          href: `${base}/services/new`,
          icon: "plus",
        },
        {
          title: "Manage users",
          description: "Review customer accounts.",
          href: `${base}/users`,
          icon: "users",
        },
        {
          title: "Transactions",
          description: "Review payment activity.",
          href: `${base}/transactions`,
          icon: "wallet",
        },
      ]
    : [
        {
          title: "Browse services",
          description: "Discover your next treatment.",
          href: "/services",
          icon: "scissors",
        },
        {
          title: "My appointments",
          description: "Track your appointment requests.",
          href: `${base}/appointments`,
          icon: "calendar",
        },
        {
          title: "My profile",
          description: "Update your account information.",
          href: "/dashboard/profile",
          icon: "user",
        },
      ];

  return (
    <section>
      <DashboardHeading
        title={isAdmin ? "Admin dashboard" : "My dashboard"}
        description="Everything you need, in one workspace."
      />

      {/* Welcome banner */}

      <div className="mb-7 flex flex-col justify-between gap-6 rounded-3xl bg-linear-to-br from-[#005C47] to-[#092C21] p-6 text-white shadow-md sm:p-8 xl:flex-row xl:items-center">
        <div className="min-w-0">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#E0F354]">
            Your studio at a glance
          </p>

          <h2
            className="wrap-anywhere text-3xl font-normal sm:text-5xl"
            style={{ fontFamily: "var(--display)" }}
          >
            Welcome back, {user.name}.
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80">
            {isAdmin
              ? "Manage appointments, services, customers and payments from your workspace."
              : "Manage your bookings and discover your next salon experience."}
          </p>
        </div>

        <Link
          href={isAdmin ? `${base}/appointments` : "/services"}
          className={`${accentAction} w-fit shrink-0 rounded-full`}
        >
          {isAdmin ? "Manage bookings" : "Explore services"}
          <DashboardIcon name="arrow" size={18} />
        </Link>
      </div>

      {/* Statistics */}

      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-[#092C21]">
          Studio overview
        </h2>

        <span className="rounded-full bg-[#E3F1E8] px-3 py-1 text-xs font-medium text-[#005C47]">
          Current totals
        </span>
      </div>

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.label}
            className={`${dashboardPanel} transition-shadow hover:shadow-md`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className={`grid size-12 place-items-center rounded-xl ${card.color}`}>
                <DashboardIcon name={card.icon} size={24} />
              </div>

              <dd className="text-4xl font-semibold tabular-nums text-[#092C21]">
                {card.value ?? 0}
              </dd>
            </div>

            <dt className="mt-5 text-sm font-medium text-[#4F6055]">
              {card.label}
            </dt>

            <div className="mt-3 h-1 w-10 rounded-full bg-[#005C47]/30" />
          </div>
        ))}
      </dl>

      {/* Quick actions */}

      <div className="mt-8">
        <h2 className="mb-4 text-lg font-semibold text-[#092C21]">
          Quick actions
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className={`${dashboardPanel} group flex items-center gap-3 transition-colors hover:border-[#005C47] hover:bg-[#E0F354]/15`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#005C47] text-[#E0F354]">
                <DashboardIcon name={action.icon} />
              </span>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold">
                  {action.title}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-[#4F6055]">
                  {action.description}
                </p>
              </div>

              <span className="text-[#005C47] transition-transform group-hover:translate-x-1">
                <DashboardIcon name="arrow" size={17} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
