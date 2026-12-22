import Button from "../common/buttons/PrimaryButton";
import CaseStudyCard from "../LandingCaseStudyV2/CaseStudyCard";
import { caseStudies } from "../LandingCaseStudyV2/data";
import { caseStudyMainData } from "./data";

export default function OtherCaseStudies() {
  const { ibrTitle, title, items } = caseStudyMainData.otherCaseStudies;

  return (
    <section className="pb-120">
      <div className="container">
        <div className="mb-[30px] flex items-center gap-3">
          <p className="text-28 uppercase leading-[1.607] text-gray1">{ibrTitle}</p>
          <span className="h-5 w-5 bg-primary" aria-hidden="true" />
        </div>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-5 xl:mb-[50px]">
          <h2 className="text-60 leading-[1.0833]">{title}</h2>
          <Button href="/case-study-v2" variant="outline">
            View all case studies
          </Button>
        </div>
        <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ slug, industry }) => {
            const study = caseStudies.find((item) => item.slug === slug);
            if (!study) return null;

            return (
              <CaseStudyCard
                key={slug}
                item={industry ? { ...study, industry } : study}
                compact
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
