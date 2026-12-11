import Image from "next/image";
import Link from "next/link";
import { studio } from "@/lib/studio";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-grid">
          <div>
            <Link href="/" className="footer-logo">
              <Image
                src="/dorpon-logo.png"
                alt="Dorpon Studio home"
                width={1536}
                height={1024}
                sizes="116px"
              />
            </Link>
            <p>Hair, beauty, and care in Dhaka.</p>
          </div>

          <div>
            <h2>Explore</h2>
            <Link href="/services">Browse services</Link>
            <Link href="/#how-it-works">How booking works</Link>
          </div>

          <div>
            <h2>Visit and contact</h2>
            <address>
              <p>{studio.address}</p>
              <p>{studio.hours}</p>
              <a href={"mailto:" + studio.email}>{studio.email}</a>
            </address>
          </div>

          <div>
            <h2>Social</h2>
            {studio.social.map(({ href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer">
                {label}
              </a>
            ))}
          </div>
        </div>

        <p className="footer-legal">© {new Date().getFullYear()} {studio.name}.</p>
      </div>
    </footer>
  );
}
