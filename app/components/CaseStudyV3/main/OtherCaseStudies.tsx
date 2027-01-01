import RichText from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import SectionTitle from "../../common/SectionTitle";
import SectionLabel from "../../common/SectionLabel";
import Button from "../../common/buttons/PrimaryButton";
import CaseStudyCard from "../listing/CaseStudyCard";
import { CASE_STUDY_V3_PATH } from "@/app/const/caseStudyV3";
import type { CaseStudyCardData } from "@/app/types/CaseStudyV3";

export default function OtherCaseStudies({
  label = "",
  title,
  companies,
}: {
  label?: string;
  title?: string;
  companies: CaseStudyCardData[];
}) {
  return (
    <section className="pb-120">
      <div className="container">
        <ScrollReveal>
          <SectionLabel title={<RichText text={label} />} className="mb-60" />
          <div className="mb-8 flex flex-wrap items-center justify-between gap-5 xl:mb-[50px]">
            {/* Without a title, the empty span keeps the button on the right. */}
            {title?.trim() ? <SectionTitle title={<RichText text={title} />} className="text-trim" /> : <span />}
            <Button href={CASE_STUDY_V3_PATH} variant="outline">
              View all case studies
            </Button>
          </div>
        </ScrollReveal>
        <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3">
          {companies.map((company, index) => (
            <ScrollReveal key={company._id} delay={index * 0.1}>
              <CaseStudyCard item={company} compact />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
