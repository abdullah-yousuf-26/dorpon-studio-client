import { AdminPagination } from "@/components/admin/pagination";
import type { AdminList } from "@/lib/admin";
import { formatPrice } from "@/lib/catalog";
import { dashboardData, displayDate } from "@/lib/dashboard";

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
    "/api/admin/transactions?page=" + encodeURIComponent(page ?? "1"),
  );

  return (
    <section>
      <header className="page-heading">
        <h1>Transactions</h1>
        <p>{list.total} {list.total === 1 ? "transaction" : "transactions"} · Dhaka time</p>
      </header>

      {list.items.length === 0 && (
        <p className="empty-state">Stripe transactions will appear here.</p>
      )}

      <ul className="grid gap-3">
        {list.items.map((item) => (
          <li key={item.id} className="grid gap-4 rounded-2xl border border-[#D9D2C2] bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="break-words text-lg font-semibold">{item.serviceName}</h2>
                <p className="mt-1 text-sm text-[#4F6055]">
                  Appointment · {displayDate(item.appointmentDate)}
                </p>
              </div>

              <span className={
                "rounded-full px-3 py-1 text-sm font-semibold capitalize " +
                (item.status === "paid" ? "bg-[#E7EFE6] text-[#092C21]" : "bg-[#FAEAE4] text-[#762A1B]")
              }>
                {item.status}
              </span>
            </div>

            <dl className="grid gap-3 text-sm sm:grid-cols-2 xl:grid-cols-4">
              <div className="min-w-0">
                <dt className="font-semibold">Customer</dt>
                <dd className="break-words">{item.customerName}</dd>
                <dd className="break-words text-[#4F6055]">{item.customerEmail}</dd>
              </div>
              <div>
                <dt className="font-semibold">Amount</dt>
                <dd>{formatPrice(item.amount / 100)} · {item.currency.toUpperCase()}</dd>
              </div>
              <div>
                <dt className="font-semibold">Stripe reference</dt>
                <dd className="font-mono">…{item.reference}</dd>
              </div>
              <div>
                <dt className="font-semibold">Transaction date</dt>
                <dd>{transactionTime.format(new Date(item.createdAt))}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <AdminPagination href={href} page={list.page} totalPages={list.totalPages} />
    </section>
  );
}
