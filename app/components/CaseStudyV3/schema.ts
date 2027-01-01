import { plainText } from "@/app/components/common/RichText";
import { buildFaqSchema } from "@/app/components/Schema/faqSchema";
import { SITE_URL } from "@/app/const/caseStudyV3";

type FaqItem = { title: string; description: string };

/** What the page itself knows, so it never has to be typed into the CMS. */
export type PageFacts = {
  /** Path of the page, such as `/case-studies/bafco/seo`. */
  path: string;
  image?: string;
  /** Questions shown on the page; empty when the section is hidden. */
  faq: FaqItem[];
};

const isType = (node: any, type: string) => [node?.["@type"]].flat().includes(type);

/** CMS structured data without its FAQ, and with the real address and image of the article. */
function corrected(schema: string, { path, image }: PageFacts) {
  const fix = (nodes: any[]): any[] =>
    nodes
      .filter((node) => !isType(node, "FAQPage"))
      .map((node) => {
        if (Array.isArray(node?.["@graph"])) return { ...node, "@graph": fix(node["@graph"]) };
        if (!isType(node, "Article")) return node;
        const { image: _typed, ...article } = node;
        return {
          ...article,
          mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}${path}` },
          ...(image && { image: new URL(image, SITE_URL).href }),
        };
      });
  try {
    const data = JSON.parse(schema);
    const nodes = fix([data].flat());
    if (nodes.length === 0) return "";
    return JSON.stringify(Array.isArray(data) ? nodes : nodes[0]);
  } catch {
    // Not valid JSON, so it is left as it was typed.
    return schema;
  }
}

/**
 * The JSON-LD blocks of a page. With `page`, the address and image of the article and the FAQ
 * come from the page itself, so they cannot differ from what visitors see.
 */
export function pageSchemas(schema = "", page?: PageFacts) {
  if (!page) return [schema].filter(Boolean);
  const faq = page.faq
    .map(({ title, description }) => ({
      title: plainText(title).trim(),
      description: plainText(description).trim(),
    }))
    .filter(({ title, description }) => title && description);
  return [
    schema && corrected(schema, page),
    faq.length > 0 && JSON.stringify(buildFaqSchema(faq)),
  ].filter((block): block is string => Boolean(block));
}
