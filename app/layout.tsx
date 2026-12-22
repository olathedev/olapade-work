import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Footer } from "./components/footer";
import { Header } from "./components/header";
import { InlineScript } from "./components/inline-script";
import { themeScript } from "./components/theme";
import { site } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.fullName} (${site.name}) · ${site.role}`,
    template: `%s · ${site.fullName}`,
  },
  description: `${site.fullName} (${site.name}) is a ${site.role.toLowerCase()} in ${site.location}, building ${site.lately.partystack.name}, ${site.lately.aleBrands.name} and ${site.lately.rooli.name}.`,
  applicationName: site.name,
  authors: [{ name: site.fullName, url: site.url }],
  creator: site.fullName,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: site.fullName,
    url: "./",
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", creator: `@${site.x}` },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The theme script sets data-theme before React hydrates.
    <html lang="en" suppressHydrationWarning>
      <head>
        <InlineScript html={themeScript} />
      </head>
      <body className="min-h-dvh bg-background font-sans text-[15px] leading-relaxed text-foreground antialiased">
        {/* The narrow centred column every page sits in. */}
        {/* 60rem of content (the three-column work grid) plus 1.5rem padding a side. */}
        <div className="mx-auto w-full max-w-[63rem]">
          <Header />
          {children}
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
