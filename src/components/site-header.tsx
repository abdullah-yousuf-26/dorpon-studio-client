"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { SignOutButton } from "./session-actions";

export function SiteHeader() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef<HTMLDivElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const accountMenu = useRef<HTMLDetailsElement>(null);

  const { data, isPending } = authClient.useSession();
  const user = data?.user;

  const isHome = pathname === "/";

  const isServices =
    pathname === "/services" ||
    pathname.startsWith("/services/");

  // Update navbar background when scrolling
  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 30);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  // Close menus when clicking outside
  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);

        if (accountMenu.current) {
          accountMenu.current.open = false;
        }
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, []);

  function closeMenus() {
    setMenuOpen(false);

    if (accountMenu.current) {
      accountMenu.current.open = false;
    }
  }

  function toggleMobileMenu() {
    if (menuOpen && accountMenu.current) {
      accountMenu.current.open = false;
    }

    setMenuOpen((previous) => !previous);
  }

  return (
    <header
      className={[
        "dorpon-header",
        isHome ? "dorpon-header-home" : "",
        scrolled ? "dorpon-header-scrolled" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          if (accountMenu.current?.open) {
            accountMenu.current.open = false;

            accountMenu.current
              .querySelector("summary")
              ?.focus();
          } else if (menuOpen) {
            closeMenus();
            menuButton.current?.focus();
          }
        }
      }}
    >
      <div
        className="dorpon-header-inner"
        ref={headerRef}
      >
        {/* =========================
            BRAND LOGO
        ========================= */}

        <Link
          href="/"
          className="dorpon-brand"
          aria-label="Dorpon Studio home"
          onClick={closeMenus}
        >
          <span>Dorpon</span>
          <small>Studio</small>
        </Link>

        {/* =========================
            MOBILE HAMBURGER BUTTON
        ========================= */}

        <button
          type="button"
          ref={menuButton}
          className="dorpon-mobile-toggle"
          onClick={toggleMobileMenu}
          aria-label={
            menuOpen
              ? "Close navigation menu"
              : "Open navigation menu"
          }
          aria-expanded={menuOpen}
          aria-controls="dorpon-header-menu"
        >
          <svg
            width="25"
            height="25"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {menuOpen ? (
              <>
                <path d="M6 6l12 12" />
                <path d="M18 6 6 18" />
              </>
            ) : (
              <>
                <path d="M4 6h16" />
                <path d="M4 12h16" />
                <path d="M4 18h16" />
              </>
            )}
          </svg>
        </button>

        {/* =========================
            NAVIGATION MENU
        ========================= */}

        <div
          id="dorpon-header-menu"
          className="dorpon-header-menu"
          data-open={menuOpen}
        >
          <nav
            className="dorpon-navigation"
            aria-label="Main navigation"
          >
            <Link
              href="/"
              className="dorpon-nav-link"
              aria-current={
                isHome ? "page" : undefined
              }
              onClick={closeMenus}
            >
              Home
            </Link>

            <Link
              href="/services"
              className="dorpon-nav-link"
              aria-current={
                isServices ? "page" : undefined
              }
              onClick={closeMenus}
            >
              Browse services
            </Link>
          </nav>

          {/* =========================
              AUTHENTICATION
          ========================= */}

          <div className="dorpon-header-actions">
            {isPending ? (
              <span
                className="dorpon-session-loading"
                role="status"
              >
                Loading...
              </span>
            ) : user ? (
              <details
                className="dorpon-account-menu"
                ref={accountMenu}
              >
                <summary>
                  <span className="dorpon-avatar">
                    {user.name
                      ?.charAt(0)
                      .toUpperCase() || "U"}
                  </span>

                  <span className="dorpon-user-name">
                    {user.name}
                  </span>

                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </summary>

                <div className="dorpon-account-panel">
                  <Link
                    href="/dashboard"
                    onClick={closeMenus}
                  >
                    Dashboard
                  </Link>

                  <SignOutButton />
                </div>
              </details>
            ) : (
              <>
                <Link
                  href="/sign-in"
                  className="dorpon-login-link"
                  onClick={closeMenus}
                >
                  Log in
                </Link>

                <Link
                  href="/sign-up"
                  className="dorpon-create-account"
                  onClick={closeMenus}
                >
                  Create account
                  <span aria-hidden="true">→</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
