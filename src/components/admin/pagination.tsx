import Link from "next/link";

export function AdminPagination({
  href,
  page,
  totalPages,
}: {
  href: string;
  page: number;
  totalPages: number;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav className="pagination" aria-label="Admin pages">
      {page > 1 && (
        <Link href={href + "?page=" + (page - 1)} className="button button-outline">
          Previous
        </Link>
      )}

      <span>Page {page} of {totalPages}</span>

      {page < totalPages && (
        <Link href={href + "?page=" + (page + 1)} className="button button-outline">
          Next
        </Link>
      )}
    </nav>
  );
}
