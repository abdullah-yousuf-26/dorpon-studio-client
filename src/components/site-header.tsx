"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { SignOutButton } from "./session-actions";

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const accountMenu = useRef<HTMLDetailsElement>(null);
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const onServices = pathname === "/services" || pathname.startsWith("/services/");

  function closeMenu() {
    setMenuOpen(false);
    if (accountMenu.current) accountMenu.current.open = false;
  }

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <Link href="/" className="wordmark" aria-label="Dorpon Studio home" onClick={closeMenu}>
          <span>Dorpon</span>
          <small>Studio</small>
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => menuOpen ? closeMenu() : setMenuOpen(true)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="site-navigation"
          className="site-navigation"
          data-open={menuOpen}
          aria-label="Main navigation"
          onKeyDown={(event) => {
            if (event.key === "Escape") closeMenu();
          }}
        >
          <Link href="/" aria-current={pathname === "/" ? "page" : undefined} onClick={closeMenu}>
            Home
          </Link>

          <Link href="/services" aria-current={onServices ? "page" : undefined} onClick={closeMenu}>
            Browse services
          </Link>

          {user && (
            <details className="account-menu" ref={accountMenu}>
              <summary>{user.name}</summary>
              <div className="account-panel">
                <Link href="/dashboard" onClick={closeMenu}>Dashboard</Link>
                <SignOutButton />
              </div>
            </details>
          )}

          {!user && !isPending && (
            <div className="account-links">
              <Link href="/sign-in" onClick={closeMenu}>Sign in</Link>
              <Link href="/sign-up" className="button button-primary" onClick={closeMenu}>
                Create account
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
