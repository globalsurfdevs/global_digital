/**
 * Copies the static v2 case study content for BAFCO into the v3 CMS collections.
 * Only adds what is missing: existing records are never changed. Images and icons are
 * uploaded to Dropbox first, and the records store the Dropbox links.
 *
 *   npx tsx --env-file=.env.local scripts/seed-case-study-v3.ts           (shows what would be added)
 *   npx tsx --env-file=.env.local scripts/seed-case-study-v3.ts --apply   (adds it)
 */
import { access, readFile } from "node:fs/promises";
import path from "node:path";
import mongoose from "mongoose";
import { uploadToDropbox } from "../lib/connectDropbox";
import connectDB from "../lib/mongodb";
import { caseStudyMainData as main } from "../app/components/CaseStudyMainV2/data";
import { caseStudySubData as sub } from "../app/components/CaseStudySubV2/data";
import { caseStudies } from "../app/components/LandingCaseStudyV2/data";
import {
  CaseStudyCompanyModel as Company,
  CaseStudyListingModel as Listing,
  CaseStudyServiceModel as Service,
} from "../app/models/CaseStudyV3";

const apply = process.argv.includes("--apply");

/** Spelling fixes only. Figures and claims are copied exactly. */
const fixText = (text: string) =>
  text
    .replace(/\s*<\/br>\s*/g, "\n")
    .replace("Fit out projects involve high value purchases", "Fit-out projects involve high-value purchases")
    .replace("furniture or fit out services", "furniture or fit-out services");

const results = ({ ibrTitle, title, items }: typeof main.headlineResultsData) => ({
  label: ibrTitle,
  title,
  items: items.map(({ number, desc }) => ({ number, text: fixText(desc) })),
});
// The companies v2 links to have no content yet, so none are selected.
const otherCaseStudies = {
  label: main.otherCaseStudies.ibrTitle,
  title: main.otherCaseStudies.title,
  items: [],
};

const card = caseStudies.find(({ slug }) => slug === "bafco")!;

const listing = {
  key: "main",
  title: "Case Studies",
  description:
    "Real results for real businesses. See how we have helped brands across the UAE and GCC grow through search, paid media and digital development.",
  seo: {
    // The site adds "| GS Digital" itself.
    metaTitle: "Case Studies | Performance & Creative Results",
    metaDescription:
      "Explore case studies showing ROI-driven results across SEO, PPC, social and web development for Dubai clients. See measurable outcomes and approaches.",
  },
};

const company = {
  name: card.companyName,
  slug: card.slug,
  isPublished: true,
  index: 1,
  industry: card.industry,
  logo: main.heroData.logo,
  card: { image: card.coverImage, categories: card.categories },
  hero: {
    image: main.heroData.heroImg,
    title: main.heroData.title,
    description: main.heroData.description,
    services: main.heroData.services,
  },
  headlineResults: results(main.headlineResultsData),
  servicesSection: {
    label: main.caseStudyServicesData.ibrTitle,
    title: main.caseStudyServicesData.title,
  },
  otherCaseStudies,
  cta: main.projectCTA,
};

const { date, services, title, description, markets, period } = sub.heroData;
const seoPage = {
  hero: { title, description, services, markets, period, dataAsOf: date },
  keyResults: results(sub.keyResultsData),
  challenge: { ...sub.challenge, description: fixText(sub.challenge.description) },
  approach: sub.approach,
  traffic: {
    ...sub.traffic,
    periodText: "January–November 2024, 2025 and 2026",
    periodLong: "January–November",
    periodShort: "Jan–Nov",
    channels: sub.traffic.channels.map(({ name, values, isNew }) => ({
      name,
      values,
      showNewBadge: isNew === true,
    })),
  },
  aiSearch: sub.aiSearch,
  results: { ...sub.results, description: fixText(sub.results.description) },
  testimonial: sub.testimonial,
  takeaways: sub.takeaways,
  faq: { items: sub.faq },
  otherCaseStudies,
  cta: sub.projectCTA,
};

// v2 reuses the SEO text on every service, so only SEO has a real detail page.
const servicePages = main.caseStudyServicesData.items.map((item, position) => ({
  name: item.csname,
  slug: item.slug,
  isPublished: true,
  hasPage: item.slug === "seo",
  index: position + 1,
  card: { image: item.img, description: item.desc },
  ...(item.slug === "seo" ? seoPage : {}),
}));

const localFile = (url: string) => path.join(process.cwd(), "public", url);
const isLocalImage = (value: unknown): value is string =>
  typeof value === "string" && /^\/images\/.+\.(svg|png|jpe?g)$/i.test(value);

function findImages(value: unknown): string[] {
  if (isLocalImage(value)) return [value];
  return value && typeof value === "object" && !(value instanceof mongoose.Types.ObjectId)
    ? Object.values(value).flatMap(findImages)
    : [];
}

function withLinks(value: any, links: Map<string, string>): any {
  if (isLocalImage(value)) return links.get(value);
  if (Array.isArray(value)) return value.map((item) => withLinks(item, links));
  if (!value || typeof value !== "object" || value instanceof mongoose.Types.ObjectId) return value;
  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, withLinks(item, links)]),
  );
}

/** The shared Dropbox helper logs access tokens, so its output is muted here. */
async function upload(url: string) {
  const { log, error } = console;
  console.log = console.error = () => {};
  try {
    const type = url.endsWith(".svg") ? "image/svg+xml" : "image/jpeg";
    const file = new File([new Uint8Array(await readFile(localFile(url)))], path.basename(url), { type });
    return await uploadToDropbox(file, `/uploads/image/${Date.now()}-case-study-${file.name.toLowerCase()}`);
  } catch (cause) {
    throw new Error(`Could not upload ${url}: ${cause instanceof Error ? cause.message : "unknown error"}`);
  } finally {
    console.log = log;
    console.error = error;
  }
}

async function seed() {
  try {
    await connectDB();
    console.log(`Database: ${mongoose.connection.name}${apply ? "" : " (dry run, nothing is written or uploaded)"}`);

    const existing = await Company.findOne({ slug: company.slug }).select("_id").lean<{ _id: mongoose.Types.ObjectId }>();
    const companyId = existing?._id ?? new mongoose.Types.ObjectId();
    const records = [
      { Model: Listing, filter: { key: "main" }, data: listing as object, label: "listing page" },
      { Model: Company, filter: { slug: company.slug }, data: { ...company, _id: companyId }, label: company.name },
      ...servicePages.map((page) => ({
        Model: Service,
        filter: { company: companyId, slug: page.slug },
        data: { ...page, company: companyId },
        label: `${company.name} / ${page.name}`,
      })),
    ];

    const pending = [];
    for (const record of records) {
      if (await (record.Model as mongoose.Model<any>).exists(record.filter)) {
        console.log(`skip  ${record.label} (already exists)`);
      } else {
        await new record.Model(record.data).validate();
        pending.push(record);
      }
    }

    const images = [...new Set(pending.flatMap(({ data }) => findImages(data)))];
    await Promise.all(images.map((url) => access(localFile(url))));
    if (!apply) {
      pending.forEach(({ label }) => console.log(`would add  ${label}`));
      images.forEach((url) => console.log(`would upload  ${url}`));
      return;
    }

    // Every upload must succeed before anything is saved.
    const links = new Map<string, string>();
    for (const url of images) {
      links.set(url, await upload(url));
      console.log(`uploaded  ${url}`);
    }
    for (const Model of [Company, Service, Listing]) await Model.createIndexes();
    for (const { Model, data, label } of pending) {
      await new Model(withLinks(data, links)).save();
      console.log(`added  ${label}`);
    }
  } catch (error) {
    console.error("Seeding failed:", error instanceof Error ? error.message : error);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
}

void seed();
