import RichText from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import SectionLabel from "../../common/SectionLabel";
import SectionTitle from "../../common/SectionTitle";

import type { InsightSectionData } from "@/app/types/CaseStudyV3";

export default function InsightSection({
  label = "",
  highlight,
  title,
  description,
}: InsightSectionData) {
  return (
    <section className="bg-black py-120">
      <div className="container grid gap-y-6 md:grid-cols-2 xl:grid-cols-[1.2fr_1fr] md:gap-x-40  3xl:grid-cols-[688px_auto] 3xl:gap-[245px]">
        <ScrollReveal>
          <SectionLabel title={<RichText text={label} />}  />
          <SectionTitle
            title={
              <>
                {highlight && (
                  <span className="text-primary"><RichText text={highlight} /> </span>
                )}
                <RichText text={title} />
              </>
            }
            className="mt-60 max-w-[18ch] text-white text-trim"
          />
        </ScrollReveal>
        <ScrollReveal as="p" delay={0.12} className="fnt-lexend self-end text-[length:var(--text-18-sm)] leading-[1.444] text-gray1 mb-[16px]">
          <RichText text={description} />
        </ScrollReveal>
      </div>
    </section>
  );
}
