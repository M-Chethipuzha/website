import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SplashIntro } from "@/components/brand/SplashIntro";
import { site } from "@/lib/config";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-display" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `MWC · ${site.name} — ${site.role}`,
    template: `%s — MWC · ${site.name}`,
  },
  description: site.tagline,
  keywords: [
    "software engineer",
    "backend engineer",
    "distributed systems",
    "Go",
    "Java",
    "Spring Boot",
    "Bangalore",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    url: siteUrl,
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.tagline,
  },
  robots: { index: true, follow: true },
};

/** JSON-LD Person schema for rich search results. */
function PersonJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    email: `mailto:${site.email}`,
    url: siteUrl,
    sameAs: site.socials.map((s) => s.url),
    address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning: next-themes mutates <html class> before React
    // hydrates, which is expected — this avoids a false hydration warning.
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${archivo.variable} ${jetbrainsMono.variable} font-sans`}>
        <ThemeProvider>
          <SplashIntro />
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-lg focus:bg-accent-600 focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Nav />
          {children}
          <Footer />
        </ThemeProvider>
        <PersonJsonLd />
      </body>
    </html>
  );
}
