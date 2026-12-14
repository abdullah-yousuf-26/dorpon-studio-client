import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/dm-sans/index.css";

import { Toaster } from "sonner";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

import "./globals.css";
import "./dorpon-theme.css";

export const metadata: Metadata = {
  title: {
    default: "Dorpon Studio",
    template: "%s | Dorpon Studio",
  },
  description:
    "Explore hair, beauty, and wellness services at Dorpon Studio.",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <SiteHeader />

        <div className="site-content">
          {children}
        </div>

        <SiteFooter />

        <Toaster
          position="top-right"
          richColors
          closeButton
        />
      </body>
    </html>
  );
}
