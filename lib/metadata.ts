import type { Metadata } from "next";
import { SITE_URL } from "./constants";

interface MetadataOptions {
  title?: string;
  description?: string;
  path?: string;
}

export function createMetadata({
  title = "Ricky Zaman — Engineering Manager and Product Owner, Toronto",
  description = "Engineering manager and product owner with 7+ years building enterprise platforms at a Top-5 Canadian bank. Leads a team of 9 engineers and owns the procurement technology roadmap, covering enterprise AI, cloud, and automation. Based in Toronto, Canada.",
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
