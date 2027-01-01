import mongoose, { Schema } from "mongoose";
import seoSchema from "./Seo";

const visible = { type: Boolean, default: true };
const section = { visible, label: String, title: String };
const list = (fields: Record<string, unknown>) => [
  new Schema(fields as any, { _id: false }),
];

const results = { ...section, items: list({ number: String, text: String }) };
const insight = { ...section, highlight: String, description: String };
const cta = {
  visible,
  title: String,
  highlight: String,
  description: String,
  buttonText: String,
};
const trafficChart = {
  subtitle: String,
  periodText: String,
  periodLong: String,
  periodShort: String,
  years: [String],
  legends: [String],
  highlightRow: Number,
  otherLegend: String,
  compareCards: Boolean,
  source: String,
  channels: list({
    name: String,
    caption: String,
    format: { type: String, enum: ["thousands", "number", "percent"] },
    values: [Number],
    showNewBadge: Boolean,
    visible,
  }),
};
const otherCaseStudies = {
  ...section,
  items: [{ type: Schema.Types.ObjectId, ref: "CaseStudyCompany" }],
};

// Collections and indexes are created by the seed script, never as a side
// effect of loading a page: local and production share one database.
const options = { timestamps: true, autoCreate: false, autoIndex: false };

const companySchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true, unique: true },
    isPublished: { type: Boolean, default: false },
    index: { type: Number, default: 0 },
    industry: { type: String, trim: true },
    logo: String,
    card: {
      image: String,
      imageAlt: { type: String, trim: true },
      categories: [String],
    },
    hero: {
      image: String,
      imageAlt: String,
      title: String,
      description: String,
      services: [String],
      serviceNames: list({ service: String, name: { type: String, trim: true } }),
    },
    headlineResults: results,
    servicesSection: section,
    otherCaseStudies,
    cta,
    seo: seoSchema,
  },
  { ...options, collection: "case_study_companies" },
);

const serviceSchema = new Schema(
  {
    company: {
      type: Schema.Types.ObjectId,
      ref: "CaseStudyCompany",
      required: true,
    },
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    isPublished: { type: Boolean, default: false },
    hasPage: { type: Boolean, default: false },
    index: { type: Number, default: 0 },
    card: {
      image: String,
      imageAlt: { type: String, trim: true },
      description: String,
    },
    hero: {
      title: String,
      description: String,
      services: [String],
      markets: String,
      period: String,
      dataAsOf: String,
    },
    keyResults: results,
    challenge: insight,
    approach: {
      ...section,
      items: list({ title: String, icon: String, description: String }),
    },
    traffic: {
      ...section,
      ...trafficChart,
      moreCharts: list(trafficChart),
    },
    adImages: {
      ...section,
      items: list({
        image: String,
        imageAlt: { type: String, trim: true },
        caption: String,
      }),
    },
    aiSearch: {
      ...section,
      items: list({
        query: String,
        caption: String,
        image: String,
        imageAlt: { type: String, trim: true },
      }),
    },
    results: insight,
    testimonial: {
      ...section,
      description: String,
      videoType: { type: String, enum: ["upload", "youtube"], default: "upload" },
      video: String,
      youtubeUrl: String,
      thumbnail: String,
      thumbnailAlt: { type: String, trim: true },
    },
    takeaways: {
      ...section,
      items: list({ title: String, description: String }),
    },
    faq: { visible, items: list({ title: String, description: String }) },
    otherCaseStudies,
    cta,
    seo: seoSchema,
  },
  { ...options, collection: "case_study_services" },
);
serviceSchema.index({ company: 1, slug: 1 }, { unique: true });

const listingSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "main" },
    title: String,
    description: String,
    seo: seoSchema,
  },
  { ...options, collection: "case_study_listing" },
);

export const CaseStudyCompanyModel =
  mongoose.models.CaseStudyCompany ||
  mongoose.model("CaseStudyCompany", companySchema);
export const CaseStudyServiceModel =
  mongoose.models.CaseStudyService ||
  mongoose.model("CaseStudyService", serviceSchema);
export const CaseStudyListingModel =
  mongoose.models.CaseStudyListing ||
  mongoose.model("CaseStudyListing", listingSchema);
