import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  ...createMetadata(),
  keywords: [
    "Ricky Zaman",
    "Engineering Manager Toronto",
    "Technical Product Manager",
    "Technical Product Owner",
    "Technical Program Manager",
    "AI Product Manager",
    "Product Owner Toronto",
    "Azure OpenAI",
    "Generative AI platform",
    "Cloud transformation",
    "DevSecOps",
  ],
  authors: [{ name: "Ricky Zaman", url: SITE_URL }],
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Ricky Zaman",
      url: SITE_URL,
      image: `${SITE_URL}/images/og-image.png`,
      jobTitle: "Managing Engineer",
      worksFor: { "@type": "Organization", name: "TD Bank Group" },
      knowsAbout: [
        "Product ownership",
        "Generative AI",
        "Azure",
        "Cloud transformation",
        "DevSecOps",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Toronto",
        addressRegion: "ON",
        addressCountry: "CA",
      },
      sameAs: [
        "https://linkedin.com/in/ricky-zaman",
        "https://github.com/riczaman",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Ricky Zaman",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* runs before paint so the stored theme applies without a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})();',
          }}
        />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=switzer@400,500,600,700,800&display=swap"
          rel="stylesheet"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- intentional: next/font requires build-time access to fonts.google.com, unavailable in this build sandbox. See README. */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
