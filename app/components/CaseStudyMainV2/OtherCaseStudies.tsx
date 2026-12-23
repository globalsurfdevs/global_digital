import ScrollReveal from "../animations/ScrollReveal";
import SectionTitle from "../common/SectionTitle";
import SectionLabel from "../common/SectionLabel";
import Button from "../common/buttons/PrimaryButton";
import CaseStudyCard from "../LandingCaseStudyV2/CaseStudyCard";
import { caseStudies } from "../LandingCaseStudyV2/data";
import { caseStudyMainData } from "./data";

export default function OtherCaseStudies({
  data = caseStudyMainData.otherCaseStudies,
}: {
  data?: typeof caseStudyMainData.otherCaseStudies;
}) {
  const { ibrTitle, title, items } = data;

  return (
    <section className="pb-120">
      <div className="container">
        <ScrollReveal>
          <SectionLabel title={ibrTitle} className="mb-60" />
          <div className="mb-8 flex flex-wrap items-center justify-between gap-5 xl:mb-[50px]">
            <SectionTitle title={title} className="text-trim" />
            <Button href="/case-study-v2" variant="outline">
              View all case studies
            </Button>
          </div>
        </ScrollReveal>
        <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ slug, industry }, index) => {
            const study = caseStudies.find((item) => item.slug === slug);
            if (!study) return null;

            return (
              <ScrollReveal key={slug} delay={index * 0.1}>
                <CaseStudyCard
                  item={industry ? { ...study, industry } : study}
                  compact
                />
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
