import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminFeedback, AdminSubmit } from "@/components/admin/feedback";
import { AdminPagination } from "@/components/admin/pagination";
import { adminData, adminId, type AdminCustomer, type AdminList } from "@/lib/admin";
import { changeCustomerAccess } from "./actions";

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
  searchParams: Promise<{ page?: string; result?: string; customer?: string }>;
}) {
  const { page, result, customer } = await searchParams;
  const id = adminId(customer);

  if (customer && !id) notFound();

  const [list, details] = await Promise.all([
    adminData<AdminList<AdminCustomer>>("/users?page=" + encodeURIComponent(page ?? "1")),
    id ? adminData<{ user: AdminCustomer }>("/users/" + id) : null,
  ]);

  return (
    <section>
      <AdminFeedback result={result} />

      <header className="page-heading">
        <h1>Manage users</h1>
        <p>{list.total} registered customers</p>
      </header>

      {details && (
        <section
          className="mb-5 rounded-2xl border border-[#D9D2C2] bg-[#F8F2E6] p-5"
          aria-label="Customer details"
        >
          <h2 className="break-words text-lg font-semibold">{details.user.name}</h2>

          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt>Email</dt>
              <dd className="break-all font-medium">{details.user.email}</dd>
            </div>
            <div>
              <dt>Account</dt>
              <dd className="font-medium">{details.user.isBlocked ? "Blocked" : "Active"}</dd>
            </div>
            <div>
              <dt>Email verification</dt>
              <dd className="font-medium">
                {details.user.emailVerified ? "Verified" : "Unverified"}
              </dd>
            </div>
            <div>
              <dt>Joined</dt>
              <dd className="font-medium">
                {details.user.createdAt
                  ? dateFormatter.format(new Date(details.user.createdAt))
                  : "Unavailable"}
              </dd>
            </div>
          </dl>

          <Link href={basePath + "?page=" + list.page} className="text-link mt-4">
            Close details
          </Link>
        </section>
      )}

      {list.items.length === 0 && (
        <p className="empty-state">Customer accounts will appear here.</p>
      )}

      <ul className="grid gap-3">
        {list.items.map((user) => (
          <li
            key={user.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#D9D2C2] bg-white p-4 sm:p-5"
          >
            <div className="min-w-0">
              <h2 className="break-words text-lg font-semibold">{user.name}</h2>
              <p className="break-all text-sm text-[#4F6055]">{user.email}</p>
              <p className="mt-1 text-sm font-medium">{user.isBlocked ? "Blocked" : "Active"}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <Link
                href={basePath + "?page=" + list.page + "&customer=" + user.id}
                className="button button-outline"
              >
                View details
              </Link>

              <form action={changeCustomerAccess}>
                <input name="id" type="hidden" value={user.id} />
                <input name="operation" type="hidden" value={user.isBlocked ? "unblock" : "block"} />

                <AdminSubmit
                  className={user.isBlocked ? "button button-primary" : "button border-red-200 text-red-800"}
                >
                  {user.isBlocked ? "Unblock" : "Block"}
                </AdminSubmit>
              </form>
            </div>
          </li>
        ))}
      </ul>

      <AdminPagination href={basePath} page={list.page} totalPages={list.totalPages} />
    </section>
  );
}
