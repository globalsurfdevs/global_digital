import RichText from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import Image from "next/image";
import type { CaseStudyService } from "@/app/types/CaseStudyV3";
import SectionHeading from "./SectionHeading";

export default function Approach({ label = "", title = "", items = [] }: NonNullable<CaseStudyService["approach"]>) {
  return (
    <section className="bg-graylight py-120">
      <div className="container">
        <SectionHeading label={label} title={title} titleClassName="text-trim" />
        <div className="mt-60 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 xl:gap-[68px]">
          {items.map((item, index) => (
            <ScrollReveal as="article" delay={index * 0.1} key={index} className="border-b border-black/20 pb-50 transition-colors hover:border-primary" >
              {item.icon && <div className="mb-40 flex size-14 items-center justify-center rounded-lg border border-primary/10 bg-primary/5 text-primary xl:size-20">
                <Image src={item.icon} alt="" width={50} height={50} className="size-9 object-contain xl:size-[50px]" />
              </div>}
              <h3 className="text-28 tracking-[-0.025em] text-trim leading-[1.214285714285714]"><RichText text={item.title} /></h3>
              <p className="fnt-lexend mt-4 whitespace-pre-line xl:mt-[24px] text-[length:var(--text-18-sm)] leading-[1.444] text-gray1">
                <RichText text={item.description} />
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
