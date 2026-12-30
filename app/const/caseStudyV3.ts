import type { TrafficChart } from "@/app/types/CaseStudyV3";

/** Public base path. When v3 replaces the live section, change this and move the route folder. */
export const CASE_STUDY_V3_PATH = "/case-study-v3";
export const CASE_STUDY_V3_TAG = "case-studies-v3";

/** Each row needs its own colour in TrafficComparison. */
export const MAX_TRAFFIC_ROWS = 6;

/**
 * Whether bars are scaled against the other cards or only within their own card.
 * Until it is chosen, only charts entirely in thousands compare their cards.
 */
export const comparesCards = ({ compareCards, channels = [] }: TrafficChart) =>
  compareCards ?? channels.every(({ format = "thousands" }) => format === "thousands");
