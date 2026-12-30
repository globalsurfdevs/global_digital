import RichText from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import SectionHeading from "./SectionHeading";
import type { CaseStudyService } from "@/app/types/CaseStudyV3";

export default function KeyResults({ label = "", title = "", items = [] }: NonNullable<CaseStudyService["keyResults"]>) {
  return (
    <section className="bg-white py-120">
      <div className="container mx-auto">
        <SectionHeading label={label} title={title} titleClassName="text-trim" />
        <div className="mt-70 grid gap-x-30 gap-y-50 md:grid-cols-2 lg:grid-cols-3">
          {/* Each result spans two shared rows, so a wrapping figure keeps the row's descriptions level. */}
          {items.map(({ number, text }, index) => (
            <ScrollReveal delay={(index % 3) * 0.1} key={index} className="row-span-2 grid grid-rows-subgrid gap-y-3 border-b border-black/20 pb-4 md:gap-y-5 md:pb-5">
              <h3 className="text-60 leading-[1.083333333333333] tracking-[-0.025em] text-primary text-trim">
                <RichText text={number} />
              </h3>
              <p className="text-18 fnt-lexend whitespace-pre-line uppercase leading-[1.444444444444444] text-black lg:min-h-[95px]">
                <RichText text={text} />
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
