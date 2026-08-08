import type { Metadata } from "next";
import { SITE_URL } from "./constants";

interface MetadataOptions {
  title?: string;
  description?: string;
  path?: string;
}

export function createMetadata({
  title = "Ricky Zaman — Engineering Manager | Cloud Architect | AI Leader | Toronto",
  description = "Ricky Zaman is an Engineering Manager and technology leader with 7+ years building cloud platforms, AI solutions, and DevSecOps systems for enterprise banking. Based in Toronto, Canada. Open to senior engineering leadership roles at Google, OpenAI, NVIDIA, Microsoft, Meta, and similar.",
  path = "/",
}: MetadataOptions = {}): Metadata {
  const url = `${SITE_URL}${path}`;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Ricky Zaman",
      images: [{ url: "/images/og-image.png", width: 1200, height: 630 }],
      locale: "en_CA",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/og-image.png"],
    },
  };
}
