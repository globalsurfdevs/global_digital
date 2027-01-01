import { plainText } from "@/app/components/common/RichText";
import { CASE_STUDY_V3_PATH } from "@/app/const/caseStudyV3";
import type { Metadata } from "next";
import type { CaseStudySeo } from "@/app/types/CaseStudyV3";

type Fallback = { title?: string; description?: string; image?: string };

/** v3 stays out of search results until it replaces the live case study section. */
export function caseStudyMetadata(
  seo: CaseStudySeo = {},
  fallback: Fallback = {},
  ...slugs: [] | [company: string] | [company: string, service: string]
): Metadata {
  const title = seo.metaTitle || plainText(fallback.title);
  const description = seo.metaDescription || plainText(fallback.description);
  const image = seo.ogImage || fallback.image;
  const twitterImage = seo.twitterImage || image;
  const canonical = [CASE_STUDY_V3_PATH, ...slugs].join("/");
  return {
    metadataBase: new URL("https://www.globalsurf.ae"),
    alternates: { canonical },
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      url: canonical,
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
