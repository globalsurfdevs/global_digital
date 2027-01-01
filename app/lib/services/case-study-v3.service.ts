import { CASE_STUDY_V3_TAG } from "@/app/const/caseStudyV3";
import {
  CaseStudyCompanyModel as Company,
  CaseStudyListingModel as Listing,
  CaseStudyServiceModel as Service,
} from "@/app/models/CaseStudyV3";
import type {
  CaseStudyCardData,
  CaseStudyCompany,
  CaseStudyListing,
  CaseStudyService,
} from "@/app/types/CaseStudyV3";
import { getCategories } from "@/app/lib/services/categories.service";
import { getIndustries } from "@/app/lib/services/industries.service";
import connectDB from "@/lib/mongodb";
import { unstable_cache } from "next/cache";
import { draftMode } from "next/headers";

const CARD_FIELDS = "name slug industry card hero.imageAlt";
const SORT = { index: 1, createdAt: 1 } as const;
const plain = <T>(value: unknown): T => JSON.parse(JSON.stringify(value));
/** Hidden items are only returned in admin preview. */
const shown = (preview: boolean) => (preview ? {} : { isPublished: true });

async function findCards(ids: string[] = []) {
  if (ids.length === 0) return [];
  const cards = plain<CaseStudyCardData[]>(
    await Company.find({ _id: { $in: ids }, isPublished: true })
      .select(CARD_FIELDS)
      .lean(),
  );
  return ids.flatMap((id) => cards.find((card) => card._id === id) ?? []);
}

async function loadListing(preview: boolean) {
  await connectDB();
  const [listing, companies, industries] = await Promise.all([
    Listing.findOne({ key: "main" }).lean(),
    Company.find(shown(preview)).sort(SORT).select(CARD_FIELDS).lean(),
    getIndustries() as Promise<{ name: string; subCategories: string[] }[]>,
  ]);
  return {
    listing: plain<CaseStudyListing>(listing || {}),
    companies: plain<CaseStudyCardData[]>(companies),
    industries: industries.map(({ name, subCategories }) => ({ name, subCategories })),
  };
}

async function loadCompany(slug: string, preview: boolean) {
  await connectDB();
  const record = await Company.findOne({ slug, ...shown(preview) }).lean();
  if (!record) return null;
  const company = plain<CaseStudyCompany>(record);
  const [services, others, digitalServices] = await Promise.all([
    Service.find({ company: company._id, ...shown(preview) })
      .sort(SORT)
      .select("name slug hasPage card")
      .lean(),
    findCards(company.otherCaseStudies?.items),
    getCategories() as Promise<{ name: string; link?: string }[]>,
  ]);
  // Links of the visible digital services, managed in the portfolio section.
  const serviceLinks: Record<string, string> = Object.fromEntries(
    digitalServices.flatMap(({ name, link }) => (link?.trim() ? [[name, link.trim()]] : [])),
  );
  return { company, services: plain<CaseStudyService[]>(services), others, serviceLinks };
}

async function loadService(companySlug: string, slug: string, preview: boolean) {
  await connectDB();
  const parent = await Company.findOne({ slug: companySlug, ...shown(preview) })
    .select("name logo")
    .lean();
  if (!parent) return null;
  const company = plain<CaseStudyCompany>(parent);
  const record = await Service.findOne({
    company: company._id,
    slug,
    ...(preview ? {} : { isPublished: true, hasPage: true }),
  }).lean();
  if (!record) return null;
  const service = plain<CaseStudyService>(record);
  return {
    company,
    service,
    others: await findCards(service.otherCaseStudies?.items),
  };
}

function cached<A extends unknown[], R>(
  name: string,
  load: (...args: [...A, boolean]) => Promise<R>,
) {
  const fromCache = unstable_cache((...args: A) => load(...args, false), [name], {
    tags: [CASE_STUDY_V3_TAG],
    revalidate: 60,
  });
  return async (...args: A) =>
    (await draftMode()).isEnabled ? load(...args, true) : fromCache(...args);
}

export const getCaseStudyListing = cached("case-study-v3-listing", loadListing);
export const getCaseStudyCompany = cached("case-study-v3-company", loadCompany);
export const getCaseStudyService = cached("case-study-v3-service", loadService);
