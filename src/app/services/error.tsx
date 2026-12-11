"use client";

import Link from "next/link";

export default function ServiceError({ reset }: { reset: () => void }) {
  return (
    <main className="site-container catalog-page">
      <header className="page-heading">
        <h1>Couldn’t load this service</h1>
        <p>Try again or return to the catalog.</p>
      </header>

      <div className="actions-row">
        <button type="button" className="button button-primary" onClick={reset}>
          Try again
        </button>
        <Link href="/services" className="button button-outline">Browse services</Link>
      </div>
    </main>
  );
}
