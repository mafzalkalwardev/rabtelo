import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Sans } from "next/font/google";
import { Providers } from "@/components/providers";
import "./tokens.css";
import "./globals.css";

const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });

const description =
  "Rabtelo is a calling desk and customer workspace for Pakistani ecommerce teams. Keep staff, GSM line assignments, customer records, and call follow-ups together.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Rabtelo · Ecommerce calling desk",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Rabtelo · Ecommerce calling desk",
    description,
    url: "/",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Rabtelo calling desk" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rabtelo · Ecommerce calling desk",
    description,
    images: ["/twitter-image"],
  },
};

const themeBootstrap = `(function(){try{var k="agent-line-theme",t=localStorage.getItem(k);document.documentElement.dataset.theme=t==="light"?"light":"dark";}catch(e){document.documentElement.dataset.theme="dark";}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Rabtelo",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Windows, macOS, Linux",
  description,
  url: "https://github.com/mafzalkalwardev/rabtelo",
  author: {
    "@type": "Person",
    name: "Muhammad Afzal Kalwar",
    url: "https://github.com/mafzalkalwardev",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body className={`${body.className} ${body.variable}`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
