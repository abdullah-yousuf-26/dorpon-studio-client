import { AdminPagination } from "@/components/admin/pagination";
import type { AdminList } from "@/lib/admin";
import { formatPrice } from "@/lib/catalog";
import { dashboardData, displayDate } from "@/lib/dashboard";

import {
  DashboardHeading,
  DashboardIcon,
  DashboardEmpty,
  StatusBadge,
  dashboardPanel,
} from "@/components/dashboard/dashboard-ui";

type TransactionRow = {
  id: string;
  customerName: string;
  customerEmail: string;
  serviceName: string;
  appointmentDate: string;
  amount: number;
  currency: string;
  reference: string;
  status: "paid" | "failed";
  createdAt: string;
};

const href = "/dashboard/admin/transactions";

const transactionTime = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Dhaka",
});

export default async function TransactionsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;

  const list = await dashboardData<AdminList<TransactionRow>>(
    `/api/admin/transactions?page=${encodeURIComponent(page ?? "1")}`
  );

  return (
    <section>
      <DashboardHeading
        title="Transactions"
        description={`${list.total} transactions · Dhaka time`}
      />

      {!list.items.length && (
        <DashboardEmpty>
          Stripe transactions will appear here.
        </DashboardEmpty>
      )}

      <ul className="grid gap-5">
        {list.items.map((item) => (
          <li key={item.id} className={dashboardPanel}>

            {/* Transaction heading */}

            <div className="flex flex-wrap items-start justify-between gap-4">

              <div className="flex min-w-0 items-center gap-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#E0F354] text-[#092C21]">
                  <DashboardIcon name="wallet" size={25} />
                </span>

                <div className="min-w-0">
                  <h2 className="wrap-anywhere text-lg font-semibold">
                    {item.serviceName}
                  </h2>

                  <p className="mt-1 text-xs text-[#4F6055]">
                    Appointment · {displayDate(item.appointmentDate)}
                  </p>
                </div>
              </div>

              <StatusBadge status={item.status} />
            </div>

            {/* Transaction details */}

            <dl className="mt-5 grid grid-cols-1 gap-4 rounded-xl bg-[#F8F2E6] p-4 sm:grid-cols-2 xl:grid-cols-4">

              <div className="min-w-0">
                <dt className="mb-2 text-xs font-medium text-[#4F6055]">
                  Customer
                </dt>

                <dd className="wrap-anywhere text-sm font-semibold">
                  {item.customerName}
                </dd>

                <dd className="mt-1 wrap-anywhere text-xs text-[#4F6055]">
                  {item.customerEmail}
                </dd>
              </div>

              <div className="min-w-0">
                <dt className="mb-2 text-xs font-medium text-[#4F6055]">
                  Amount
                </dt>

                <dd className="text-xl font-bold text-[#005C47]">
                  {formatPrice(item.amount / 100)}
                </dd>

                <dd className="mt-1 text-xs text-[#4F6055]">
                  {item.currency.toUpperCase()}
                </dd>
              </div>

              <div className="min-w-0">
                <dt className="mb-2 text-xs font-medium text-[#4F6055]">
                  Stripe reference
                </dt>

                <dd className="wrap-anywhere font-mono text-sm">
                  …{item.reference}
                </dd>
              </div>

              <div>
                <dt className="mb-2 text-xs font-medium text-[#4F6055]">
                  Transaction date
                </dt>

                <dd className="text-sm font-medium">
                  {transactionTime.format(
                    new Date(item.createdAt)
                  )}
                </dd>
              </div>

            </dl>
          </li>
        ))}
      </ul>

      <AdminPagination
        href={href}
        page={list.page}
        totalPages={list.totalPages}
      />
    </section>
  );
}
