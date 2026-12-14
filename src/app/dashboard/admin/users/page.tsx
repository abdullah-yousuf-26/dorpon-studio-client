import Link from "next/link";
import { notFound } from "next/navigation";

import {
  AdminFeedback,
  AdminSubmit,
} from "@/components/admin/feedback";

import { AdminPagination } from "@/components/admin/pagination";

import {
  adminData,
  adminId,
  type AdminCustomer,
  type AdminList,
} from "@/lib/admin";

import { changeCustomerAccess } from "./actions";

import {
  DashboardHeading,
  DashboardAvatar,
  DashboardEmpty,
  StatusBadge,
  dashboardPanel,
  primaryAction,
  secondaryAction,
  dangerAction,
} from "@/components/dashboard/dashboard-ui";

const basePath = "/dashboard/admin/users";

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "Asia/Dhaka",
});

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
    result?: string;
    customer?: string;
  }>;
}) {
  const { page, result, customer } = await searchParams;

  const id = adminId(customer);

  if (customer && !id) notFound();

  const [list, details] = await Promise.all([
    adminData<AdminList<AdminCustomer>>(
      `/users?page=${encodeURIComponent(page ?? "1")}`
    ),
    id
      ? adminData<{ user: AdminCustomer }>(`/users/${id}`)
      : null,
  ]);

  return (
    <section>
      <AdminFeedback result={result} />

      <DashboardHeading
        title="Manage users"
        description={`${list.total} registered customers`}
      />

      {/* Customer details */}

      {details && (
        <section
          className={`${dashboardPanel} mb-6 border-l-4 border-l-[#005C47]`}
          aria-label="Customer details"
        >
          <div className="flex items-center gap-4">
            <DashboardAvatar name={details.user.name} />

            <div className="min-w-0">
              <h2 className="wrap-anywhere text-xl font-semibold">
                {details.user.name}
              </h2>

              <p className="wrap-anywhere text-sm text-[#4F6055]">
                {details.user.email}
              </p>
            </div>
          </div>

          <dl className="mt-5 grid gap-4 rounded-xl bg-[#F8F2E6] p-4 sm:grid-cols-2">

            <div>
              <dt className="mb-2 text-xs text-[#4F6055]">
                Account status
              </dt>
              <dd>
                <StatusBadge
                  status={
                    details.user.isBlocked
                      ? "Blocked"
                      : "Active"
                  }
                />
              </dd>
            </div>

            <div>
              <dt className="mb-2 text-xs text-[#4F6055]">
                Email verification
              </dt>
              <dd>
                <StatusBadge
                  status={
                    details.user.emailVerified
                      ? "Verified"
                      : "Unverified"
                  }
                />
              </dd>
            </div>

            <div>
              <dt className="mb-2 text-xs text-[#4F6055]">
                Joined
              </dt>

              <dd className="text-sm font-semibold">
                {details.user.createdAt
                  ? dateFormatter.format(
                      new Date(details.user.createdAt)
                    )
                  : "Unavailable"}
              </dd>
            </div>
          </dl>

          <Link
            href={`${basePath}?page=${list.page}`}
            className={`${secondaryAction} mt-4`}
          >
            Close details
          </Link>
        </section>
      )}

      {!list.items.length && (
        <DashboardEmpty>
          Customer accounts will appear here.
        </DashboardEmpty>
      )}

      {/* Customer list */}

      <ul className="grid gap-4">
        {list.items.map((user) => (
          <li key={user.id} className={dashboardPanel}>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex min-w-0 items-center gap-4">
                <DashboardAvatar name={user.name} />

                <div className="min-w-0">
                  <h2 className="wrap-anywhere text-lg font-semibold">
                    {user.name}
                  </h2>

                  <p className="mt-1 wrap-anywhere text-sm text-[#4F6055]">
                    {user.email}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <StatusBadge
                      status={user.isBlocked ? "Blocked" : "Active"}
                    />

                    {user.emailVerified && (
                      <StatusBadge status="Verified" />
                    )}
                  </div>
                </div>
              </div>

              {/* Customer actions */}

              <div className="flex shrink-0 flex-wrap gap-2">

                <Link
                  href={`${basePath}?page=${list.page}&customer=${user.id}`}
                  className={secondaryAction}
                >
                  View details
                </Link>

                <form action={changeCustomerAccess}>
                  <input
                    type="hidden"
                    name="id"
                    value={user.id}
                  />

                  <input
                    type="hidden"
                    name="operation"
                    value={user.isBlocked ? "unblock" : "block"}
                  />

                  <AdminSubmit
                    className={
                      user.isBlocked
                        ? primaryAction
                        : dangerAction
                    }
                  >
                    {user.isBlocked ? "Unblock" : "Block"}
                  </AdminSubmit>
                </form>

              </div>
            </div>
          </li>
        ))}
      </ul>

      <AdminPagination
        href={basePath}
        page={list.page}
        totalPages={list.totalPages}
      />
    </section>
  );
}