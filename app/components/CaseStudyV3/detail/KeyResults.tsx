import ScrollReveal from "../../animations/ScrollReveal";
import SectionHeading from "./SectionHeading";
import type { CaseStudyService } from "@/app/types/CaseStudyV3";

export default function KeyResults({ label = "", title = "", items = [] }: NonNullable<CaseStudyService["keyResults"]>) {
  return (
    <section className="bg-white py-120">
      <div className="container mx-auto">
        <SectionHeading label={label} title={title} titleClassName="text-trim" />
        <div className="mt-70 grid gap-x-30 gap-y-50 md:grid-cols-2 lg:grid-cols-3">
          {items.map(({ number, text }, index) => (
            <ScrollReveal delay={(index % 3) * 0.1} key={index} className="border-b border-black/20 pb-0 lg:min-h-[177px]">
              <h3 className="text-60 leading-[1.083333333333333] tracking-[-0.025em] text-primary text-trim mb-3 md:mb-5 text-trim">
                {number}
              </h3>
              <p className="text-18 fnt-lexend whitespace-pre-line uppercase leading-[1.444444444444444] text-black">
                {text}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
