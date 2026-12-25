import type { Metadata } from "next";
import CaseStudyList from "@/app/components/CaseStudyV3/listing/CaseStudyList";
import ListingHero from "@/app/components/CaseStudyV3/listing/ListingHero";
import { caseStudyMetadata } from "@/app/components/CaseStudyV3/metadata";
import PageExtras from "@/app/components/CaseStudyV3/PageExtras";
import { getCaseStudyListing } from "@/app/lib/services/case-study-v3.service";

export async function generateMetadata(): Promise<Metadata> {
  const { listing } = await getCaseStudyListing();
  return caseStudyMetadata(listing.seo, listing);
}

export default async function Page() {
  const { listing, companies, industries } = await getCaseStudyListing();
  return (
    <>
      <ListingHero title={listing.title} description={listing.description} />
      <CaseStudyList data={companies} industries={industries} />
      <PageExtras seo={listing.seo} />
    </>
  );
}
