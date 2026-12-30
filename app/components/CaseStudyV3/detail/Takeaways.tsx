import RichText from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import SectionHeading from "./SectionHeading";
import type { CaseStudyService } from "@/app/types/CaseStudyV3";

export default function Takeaways({ label = "", title = "", items = [] }: NonNullable<CaseStudyService["takeaways"]>) {
  return (
    <section className="bg-graylight py-120">
      <div className="container">
        <SectionHeading label={label} title={title} titleClassName="text-trim" />
        <ol className="mt-50 grid gap-8 lg:grid-cols-3 xl:mt-80 xl:gap-80">
          {items.map((item, index) => (
            <ScrollReveal as="li" delay={index * 0.1} key={index} className="border-l border-black/15 pl-5 xl:pl-40" >
              <div className="flex items-center gap-5">
                <span aria-hidden="true"
                  className="text-28 grid size-14 shrink-0 place-items-center rounded-lg bg-primary/20 text-primary xl:size-20 border border-primary/12"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-28 leading-tight tracking-[-0.025em]">
                  <RichText text={item.title} />
                </h3>
              </div>
              <p className="fnt-lexend mt-6 text-[length:var(--text-18-sm)] leading-[1.444] text-gray1">
                <RichText text={item.description} />
              </p>
            </ScrollReveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
