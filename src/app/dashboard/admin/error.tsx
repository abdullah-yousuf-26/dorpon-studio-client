"use client";

import Link from "next/link";

export default function AdminError({ reset }: { reset: () => void }) {
  return (
    <section className="empty-state">
      <h1 className="text-lg font-semibold">The admin workspace could not load</h1>
      <p className="mt-2">Check that the API is running and try again.</p>

      <div className="actions-row">
        <button type="button" className="button button-primary" onClick={reset}>
          Try again
        </button>
        <Link href="/dashboard" className="button button-outline">Dashboard</Link>
      </div>
    </section>
  );
}
