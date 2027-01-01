import type { TrafficChart, TrafficSection } from "@/app/types/CaseStudyV3";

/** Public base path. When v3 replaces the live section, change this and move the route folder. */
export const CASE_STUDY_V3_PATH = "/case-study-v3";
export const SITE_URL = "https://www.globalsurf.ae";
export const CASE_STUDY_V3_TAG = "case-studies-v3";

/** Each row needs its own colour in TrafficComparison. */
export const MAX_TRAFFIC_ROWS = 6;

/**
 * Whether bars are scaled against the other cards or only within their own card.
 * Until it is chosen, only charts entirely in thousands compare their cards.
 */
export const comparesCards = ({ compareCards, channels = [] }: TrafficChart) =>
  compareCards ?? channels.every(({ format = "thousands" }) => format === "thousands");

/** The charts of a section with only their visible cards. A chart whose cards are all hidden is left out. */
export const visibleCharts = ({ moreCharts = [], ...chart }: TrafficSection): TrafficChart[] =>
  [chart, ...moreCharts]
    .map((item) => ({
      ...item,
      // Decided from every card, so hiding one does not change how the others are scaled.
      compareCards: comparesCards(item),
      channels: (item.channels || []).filter(({ visible }) => visible !== false),
    }))
    .filter(({ channels }) => channels.length > 0);
