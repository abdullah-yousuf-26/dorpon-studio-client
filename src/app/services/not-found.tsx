import Link from "next/link";

export default function ServiceNotFound() {
  return (
    <main className="site-container catalog-page">
      <header className="page-heading">
        <h1>Service unavailable</h1>
        <p>This service may have moved or is no longer offered.</p>
      </header>
      <Link href="/services" className="button button-primary">Browse services</Link>
    </main>
  );
}
