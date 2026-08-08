import type { Metadata } from "next";
import { createMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  ...createMetadata(),
  keywords: [
    "Engineering Manager",
    "Engineering Manager Toronto",
    "Software Engineering Manager Canada",
    "AI Engineering Manager",
    "DevSecOps Leader",
    "Cloud Engineering Manager",
    "Technical Leader",
    "Platform Engineering Manager",
    "Azure Cloud Architect",
    "Kubernetes Engineering",
    "DevSecOps Engineer Canada",
    "Generative AI Platform",
    "Full Stack Engineering Manager",
    "Ricky Zaman",
    "Ricky Zaman Engineering Manager",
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
      image: `${SITE_URL}/images/ricky-zaman.jpg`,
      jobTitle: "Engineering Manager",
      knowsAbout: [
        "Engineering Leadership",
        "Cloud Architecture",
        "Generative AI",
        "DevSecOps",
        "Kubernetes",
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
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Dancing+Script:wght@600;700&display=swap"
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
