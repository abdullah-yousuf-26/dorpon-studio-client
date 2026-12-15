"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { SignOutButton } from "@/components/session-actions";
import type { DashboardUser } from "@/lib/dashboard-user";

import {
  DashboardAvatar,
  DashboardIcon,
  type DashboardIconName,
} from "./dashboard-ui";

type NavigationItem = {
  label: string;
  href: string;
  icon: DashboardIconName;
};

export function DashboardSidebar({
  user,
}: {
  user: DashboardUser;
}) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isAdmin = user.role === "admin";
  const base = `/dashboard/${user.role}`;

  const links: NavigationItem[] = [
    {
      label: "Overview",
      href: base,
      icon: "home",
    },
    {
      label: isAdmin
        ? "Manage appointments"
        : "My appointments",
      href: `${base}/appointments`,
      icon: "calendar",
    },
    ...(isAdmin
      ? [
          {
            label: "Manage services",
            href: `${base}/services`,
            icon: "scissors" as const,
          },
          {
            label: "Manage users",
            href: `${base}/users`,
            icon: "users" as const,
          },
          {
            label: "Transactions",
            href: `${base}/transactions`,
            icon: "wallet" as const,
          },
        ]
      : []),
    {
      label: "My profile",
      href: "/dashboard/profile",
      icon: "user",
    },
  ];

  return (
    <aside className="h-fit min-w-0 rounded-2xl bg-[#092C21] p-4 text-[#FCF9F2] shadow-lg lg:sticky lg:top-24 lg:p-5">
      {/* Sidebar branding */}

      <div className="flex items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex flex-col"
        >
          <span
            className="text-4xl leading-none"
            style={{ fontFamily: "var(--display)" }}
          >
            Dorpon
          </span>

          <span className="mt-1 text-[10px] font-semibold tracking-[0.4em] text-[#E0F354]">
            STUDIO
          </span>
        </Link>

        {/* Mobile menu button */}

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-expanded={menuOpen}
          aria-controls="dashboard-menu"
          aria-label={
            menuOpen
              ? "Close dashboard menu"
              : "Open dashboard menu"
          }
          className="grid size-11 place-items-center rounded-xl bg-[#005C47] text-[#E0F354] lg:hidden"
        >
          <DashboardIcon
            name={menuOpen ? "close" : "menu"}
          />
        </button>
      </div>

      <div
        id="dashboard-menu"
        className={`${menuOpen ? "block" : "hidden"} lg:block`}
      >
        {/* User information */}

        <div className="my-6 flex min-w-0 items-center gap-3 rounded-xl bg-white/8 p-3">
          <DashboardAvatar name={user.name} />

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {user.name}
            </p>

            <p className="mt-1 text-xs text-[#E0F354]">
              {isAdmin
                ? "Administrator"
                : "Customer account"}
            </p>
          </div>
        </div>

        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
          Workspace
        </p>

        {/* Navigation */}

        <nav
          aria-label="Dashboard navigation"
          className="grid gap-2"
        >
          {links.map((link) => {
            const active =
              pathname === link.href ||
              (link.href !== base &&
                pathname.startsWith(`${link.href}/`));

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-12 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors duration-300 ${
                  active
                    ? "bg-[#E0F354] font-semibold text-[#092C21]"
                    : "text-white/80 hover:bg-[#005C47] hover:text-white"
                }`}
              >
                <DashboardIcon name={link.icon} size={19} />

                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

      {/* Sign out */}

      <div
        className="
          mt-6 border-t border-white/15 pt-5
          [&_button]:w-full
          [&_button]:rounded-xl
          [&_button]:border-transparent!
          [&_button]:bg-[#FD550A]!
          [&_button]:text-[#092C21]!
          [&_button]:font-semibold
          [&_button]:transition-colors
          [&_button]:duration-300
          [&_button:hover]:bg-[#E0F354]!
          [&_button:hover]:text-[#092C21]!
        "
      >
        <SignOutButton />
      </div>
      </div>
    </aside>
  );
}
