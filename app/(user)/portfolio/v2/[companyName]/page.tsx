import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PortfolioDetails from "@/app/components/Portfolio-details";
import { getNewPortfolioPageData } from "@/app/lib/services/newPortfolio.service";
import { getInstagramFeed } from "@/app/lib/integrations/instagram/getInstagramFeed";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ companyName: string }>;
}): Promise<Metadata> {
  const { companyName } = await params;
  const data = await getNewPortfolioPageData(companyName, "listed");
  if (!data) notFound();

  const portfolio = data.portfolio;
  const seo = data.seo || portfolio.seo;
  const title = seo?.metaTitle || portfolio.metaTitle || "Global Surf Digital";
  const description =
    seo?.metaDescription || portfolio.metaDescription || "Global Surf Digital";
  const bannerImage = portfolio.newBannerImage || portfolio.bannerImage;

  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      title: seo?.ogTitle || title,
      description: seo?.ogDescription || description,
      siteName: "GS Digital",
      locale: "en_AE",
      type: "website",
      images: seo?.ogImage || bannerImage
        ? [{ url: seo?.ogImage || bannerImage!, alt: seo?.ogImageAlt }]
        : undefined,
    },
  };
}

export default async function PortfolioV2PreviewPage({
  params,
}: {
  params: Promise<{ companyName: string }>;
}) {
  const { companyName } = await params;
  const data = await getNewPortfolioPageData(companyName, "listed");
  if (!data) notFound();

  const instagramPosts = data.portfolio?._id
    ? await getInstagramFeed(String(data.portfolio._id))
    : [];

  return (
    <PortfolioDetails
      data={data}
      endpoint={companyName}
      instagramPosts={instagramPosts}
      isV2Preview
      successStories={data.successStories}
    />
  );
}
