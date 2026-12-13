"use client";

import Link from "next/link";

export default function PageError({ retry }: { retry: () => void }) {
  return (
    <main className="site-container catalog-page">
      <section className="empty-state">
        <h1 className="text-2xl font-semibold">This page is temporarily unavailable</h1>
        <p className="mt-2">Try loading it again in a moment.</p>

        <div className="actions-row">
          <button type="button" className="button button-primary" onClick={retry}>
            Try again
          </button>
          <Link href="/" className="button button-outline">Go home</Link>
        </div>
      </section>
    </main>
  );
}
