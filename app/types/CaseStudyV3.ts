export type CaseStudySeo = {
  metaTitle?: string;
  metaDescription?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogImageAlt?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  schema?: string;
};

type Section = { visible?: boolean; label?: string; title?: string };

export type ResultItem = { number?: string; text?: string };
export type TextItem = { title?: string; description?: string };
export type ResultsSection = Section & { items?: ResultItem[] };
export type InsightSectionData = Section & {
  highlight?: string;
  description?: string;
};
export type OtherCaseStudiesSection = Section & { items?: string[] };
export type CtaSection = {
  visible?: boolean;
  title?: string;
  highlight?: string;
  description?: string;
  buttonText?: string;
};
/** How figures are shown: 20.0k, 19,497 or 36%. */
export type TrafficFormat = "thousands" | "number" | "percent";
export type TrafficChannel = {
  name?: string;
  /** Text under the name. Falls back to the section's `periodLong`. */
  caption?: string;
  /** Thousands when not set. */
  format?: TrafficFormat;
  /** One figure per row, in the same order as `years`. */
  values?: (number | null)[];
  showNewBadge?: boolean;
  /** When false the card stays in the CMS but is not on the page. */
  visible?: boolean;
};
/** One chart: rows compared on a set of cards, with its own title and colour key. */
export type TrafficChart = {
  subtitle?: string;
  periodText?: string;
  periodLong?: string;
  periodShort?: string;
  /** Row labels: years, or any text such as "Before". Older records hold numbers. */
  years?: (string | number)[];
  /** Colour key text per row, when it differs from `periodShort` and the label. */
  legends?: string[];
  /** Position of the one row shown in red. When not set, the last row is red. */
  highlightRow?: number | null;
  /** Colour key text for the other rows when one row is highlighted. */
  otherLegend?: string;
  compareCards?: boolean;
  source?: string;
  channels?: TrafficChannel[];
};
export type TrafficSection = Section &
  TrafficChart & {
    /** Further charts under the first one, for data with different rows. */
    moreCharts?: TrafficChart[];
  };

export type CaseStudyCompany = {
  _id: string;
  name: string;
  slug: string;
  isPublished?: boolean;
  index?: number;
  industry?: string;
  logo?: string;
  card?: {
    image?: string;
    /** Falls back to the banner alt text, then the company name. */
    imageAlt?: string;
    categories?: string[];
  };
  hero?: {
    image?: string;
    imageAlt?: string;
    title?: string;
    description?: string;
    services?: string[];
    /** Names used on this page only, in place of the shared service name. */
    serviceNames?: { service: string; name: string }[];
  };
  headlineResults?: ResultsSection;
  servicesSection?: Section;
  otherCaseStudies?: OtherCaseStudiesSection;
  cta?: CtaSection;
  seo?: CaseStudySeo;
};

export type CaseStudyService = {
  _id: string;
  company: string;
  name: string;
  slug: string;
  /** Shown on the company page. */
  isPublished?: boolean;
  /** Detail page is ready; when false the card is shown without a link. */
  hasPage?: boolean;
  index?: number;
  card?: {
    image?: string;
    /** Falls back to the company and service names. */
    imageAlt?: string;
    description?: string;
  };
  hero?: {
    title?: string;
    description?: string;
    services?: string[];
    markets?: string;
    period?: string;
    dataAsOf?: string;
  };
  keyResults?: ResultsSection;
  challenge?: InsightSectionData;
  approach?: Section & { items?: (TextItem & { icon?: string })[] };
  traffic?: TrafficSection;
  /** Ad creatives shown side by side, such as Instagram ads. */
  adImages?: Section & {
    /** `imageAlt` falls back to the caption, then the section title. */
    items?: { image?: string; imageAlt?: string; caption?: string }[];
  };
  aiSearch?: Section & {
    /** `caption` says where and when the answer was seen. `imageAlt` falls back to the query. */
    items?: { query?: string; caption?: string; image?: string; imageAlt?: string }[];
  };
  results?: InsightSectionData;
  testimonial?: Section & {
    description?: string;
    videoType?: "upload" | "youtube";
    /** Uploaded file. */
    video?: string;
    youtubeUrl?: string;
    thumbnail?: string;
    /** Falls back to the company name and "testimonial video". */
    thumbnailAlt?: string;
  };
  takeaways?: Section & { items?: TextItem[] };
  faq?: { visible?: boolean; items?: TextItem[] };
  otherCaseStudies?: OtherCaseStudiesSection;
  cta?: CtaSection;
  seo?: CaseStudySeo;
};

export type CaseStudyListing = {
  title?: string;
  description?: string;
  seo?: CaseStudySeo;
};

export type CaseStudyCardData = Pick<
  CaseStudyCompany,
  "_id" | "name" | "slug" | "industry" | "card"
> & { hero?: Pick<NonNullable<CaseStudyCompany["hero"]>, "imageAlt"> };
