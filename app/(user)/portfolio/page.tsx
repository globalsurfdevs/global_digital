import type { Metadata } from "next";
import Portfolio from "@/app/components/Portfolio";
import { getPublishedNewPortfolioListing } from "@/app/lib/services/newPortfolio.service";
import { getIndustries } from "@/app/lib/services/industries.service";
import { getCategories } from "@/app/lib/services/categories.service";

export const metadata: Metadata = {
  title: "Our Work | Digital Marketing & Web Development Portfolio",
  description:
    "Explore the GS Digital portfolio featuring digital marketing, web development, performance marketing, and branding projects across diverse industries.",
  alternates: {
    canonical: "https://www.globalsurf.ae/portfolio",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function PortfolioListingPage() {
  const [portfolios, industries, categories] = await Promise.all([
    getPublishedNewPortfolioListing(),
    getIndustries(),
    getCategories(),
  ]);

  return (
    <Portfolio
      data={portfolios}
      industries={industries ?? []}
      categories={categories ?? []}
      showPagination
    />
  );
}
