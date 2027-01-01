import { draftMode } from "next/headers";
import type { CaseStudySeo } from "@/app/types/CaseStudyV3";
import { pageSchemas, type PageFacts } from "./schema";

type Props = {
  seo?: CaseStudySeo;
  /** Given on service pages, to complete their structured data. */
  page?: PageFacts;
};

/** Structured data from the CMS, plus a notice while an admin is previewing hidden content. */
export default async function PageExtras({ seo, page }: Props) {
  const { isEnabled } = await draftMode();
  return (
    <>
      {pageSchemas(seo?.schema, page).map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: schema.replace(/</g, "\\u003c") }}
        />
      ))}
      {isEnabled && (
        <div className="fixed bottom-4 left-4 z-[1000] flex items-center gap-3 rounded-full bg-black px-5 py-3 text-sm text-white shadow-lg">
          Admin preview: hidden pages are visible to you
          {/* A full page load is needed to clear the preview cookie. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/api/case-studies/preview?exit=1" className="underline">
            Exit
          </a>
        </div>
      )}
    </>
  );
}
