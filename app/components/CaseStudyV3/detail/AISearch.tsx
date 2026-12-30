import RichText, { plainText } from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import type { CaseStudyService } from "@/app/types/CaseStudyV3";

type Props = NonNullable<CaseStudyService["aiSearch"]> & {
  /** Set when the section above does not already leave a white gap. */
  spaceAbove?: boolean;
};

export default function AISearch({ label = "", title = "", items = [], spaceAbove = false }: Props) {
  return (
    <section className={spaceAbove ? "py-120" : "pb-120"}>
      <div className="container">
        <SectionHeading label={label} title={title} titleClassName="text-trim" />
        <div className="mt-60 grid gap-5 md:grid-cols-3">
          {items.map(({ query, image }, index) => (
            <ScrollReveal as="figure" delay={index * 0.1}
              key={index}
              className="overflow-hidden rounded-[10px] border border-black/15 transition-colors hover:bg-primary/10"
            >
              <div className="relative aspect-[789/438] overflow-hidden rounded-[10px] bg-[#dfdfdf]">
                {image && <Image
                  src={image}
                  alt={`AI answer for “${plainText(query)}”`}
                  fill
                  sizes="(min-width: 768px) 30vw, 95vw"
                  className="object-contain"
                />}
              </div>
              <figcaption className="px-30 pt-40 pb-40 xl:pb-[47px] text-24 leading-[1.25] tracking-[-0.025em] whitespace-pre-line text-trim">
                “<RichText text={query} />”
              </figcaption>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
