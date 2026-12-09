import type { Metadata, Viewport } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { SkipLink } from "@/components/site/SkipLink";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import site from "@/data/site.json";
import { SITE_URL } from "@/lib/site-url";

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.name, template: "%s // Ram Katwal" },
  // TODO(ram): confirm this description.
  description:
    "Ram Katwal is a product designer and design engineer in Nepal, designing thoughtful interfaces and polished digital products.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image", creator: "@visualsofalex11" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role.replace(/ at .*$/, ""),
  url: SITE_URL,
  sameAs: site.socials.map((s) => s.href),
  address: { "@type": "PostalAddress", addressCountry: "NP" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={geistMono.variable} suppressHydrationWarning>
      <body className="py-20 font-mono text-xs/5 antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
          />
          <SkipLink />
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
            <Analytics />
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
