import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortfolioDetails from "@/app/components/Portfolio-details";
import { formatLinkForPortfolio } from "@/app/helpers/formatLink";
import { getNewPortfolioPageData } from "@/app/lib/services/newPortfolio.service";
import { getInstagramFeed } from "@/app/lib/integrations/instagram/getInstagramFeed";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ companyName: string }>;
}): Promise<Metadata> {
  const { companyName } = await params;
  const slug = formatLinkForPortfolio(companyName);
  const data = await getNewPortfolioPageData(companyName);
  if (!data?.isPublished) notFound();
  const portfolio = data?.portfolio;
  const seo = "seo" in (data || {}) ? data?.seo : portfolio?.seo;
  const title = seo?.metaTitle || portfolio?.metaTitle || "Global Surf Digital";
  const description =
    seo?.metaDescription || portfolio?.metaDescription || "Global Surf Digital";
  const bannerImage =
    portfolio?.newBannerImage || portfolio?.bannerImage || undefined;

  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: { canonical: `https://www.globalsurf.ae/portfolio/${slug}` },
    openGraph: {
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      url: `https://www.globalsurf.ae/portfolio/${slug}`,
      siteName: "GS Digital",
      locale: "en_AE",
      type: "website",
      images: seo?.ogImage || bannerImage
        ? [{ url: seo?.ogImage || bannerImage!, alt: seo?.ogImageAlt }]
        : undefined,
    },
    twitter: {
      card: seo?.twitterImage || bannerImage ? "summary_large_image" : "summary",
      site: "@GlobalSurf_D",
      title: seo?.twitterTitle || title,
      description: seo?.twitterDescription || description,
      images: seo?.twitterImage || bannerImage
        ? [{
            url: seo?.twitterImage || bannerImage!,
            alt: seo?.ogImageAlt,
          }]
        : undefined,
    },
  };
}

export default async function PublishedPortfolioPage({
  params,
}: {
  params: Promise<{ companyName: string }>;
}) {
  const { companyName } = await params;

 
  const data = await getNewPortfolioPageData(companyName);
  if (!data?.isPublished) notFound();
  // Fetched on the server so the feed is in the first HTML. Empty when
  // Instagram isn't connected, in which case the section is not shown.
  const instagramPosts = data.portfolio?._id
    ? await getInstagramFeed(String(data.portfolio._id))
    : [];
  return (
    <PortfolioDetails
      data={data}
      endpoint={companyName}
      instagramPosts={instagramPosts}
      successStories={"successStories" in data ? data.successStories : []}
    />
  );
}
