import { plainText } from "@/app/components/common/RichText";
import type { Metadata } from "next";
import type { CaseStudySeo } from "@/app/types/CaseStudyV3";

type Fallback = { title?: string; description?: string; image?: string };

/** v3 stays out of search results until it replaces the live case study section. */
export function caseStudyMetadata(
  seo: CaseStudySeo = {},
  fallback: Fallback = {},
): Metadata {
  const title = seo.metaTitle || plainText(fallback.title);
  const description = seo.metaDescription || plainText(fallback.description);
  const image = seo.ogImage || fallback.image;
  const twitterImage = seo.twitterImage || image;
  return {
    metadataBase: new URL("https://www.globalsurf.ae"),
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title: seo.ogTitle || title,
      description: seo.ogDescription || description,
      siteName: "GS Digital",
      locale: "en_AE",
      type: "website",
      images: image ? [{ url: image, alt: seo.ogImageAlt }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.twitterTitle || seo.ogTitle || title,
      description: seo.twitterDescription || seo.ogDescription || description,
      images: twitterImage ? [twitterImage] : undefined,
    },
  };
}
