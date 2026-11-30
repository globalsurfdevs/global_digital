import type { Metadata } from "next";
import Portfolio from "@/app/components/Portfolio";
import { getPublishedNewPortfolioListing } from "@/app/lib/services/newPortfolio.service";
import { getIndustries } from "@/app/lib/services/industries.service";
import { getCategories } from "@/app/lib/services/categories.service";

export const metadata: Metadata = {
  title: "Portfolio | GS Digital Dubai",
  description:
    "Explore the GS Digital portfolio of digital marketing, creative, and branding work.",
  robots: { index: true, follow: true },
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
