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
export type TrafficChannel = {
  name?: string;
  values?: (number | null)[];
  showNewBadge?: boolean;
};
export type TrafficSection = Section & {
  subtitle?: string;
  periodText?: string;
  periodLong?: string;
  periodShort?: string;
  years?: number[];
  channels?: TrafficChannel[];
};

export type CaseStudyCompany = {
  _id: string;
  name: string;
  slug: string;
  isPublished?: boolean;
  index?: number;
  industry?: string;
  logo?: string;
  card?: { image?: string; categories?: string[] };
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
  card?: { image?: string; description?: string };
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
  aiSearch?: Section & { items?: { query?: string; image?: string }[] };
  results?: InsightSectionData;
  testimonial?: Section & {
    description?: string;
    videoType?: "upload" | "youtube";
    /** Uploaded file. */
    video?: string;
    youtubeUrl?: string;
    thumbnail?: string;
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
>;
