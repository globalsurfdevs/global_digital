import RichText, { plainText } from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import ImagePopup from "./ImagePopup";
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
          {items.map(({ query, caption, image, imageAlt }, index) => (
            <ScrollReveal as="figure" delay={index * 0.1}
              key={index}
              className="group relative overflow-hidden rounded-[10px] border border-black/15 transition-colors hover:bg-primary/10"
            >
              {image ? (
                <ImagePopup
                  src={image}
                  alt={imageAlt?.trim() || `AI answer for “${plainText(query)}”`}
                  title={plainText(query)}
                  caption={plainText(caption).trim()}
                />
              ) : (
                <div className="aspect-[789/438] rounded-[10px] bg-[#dfdfdf]" />
              )}
              <figcaption className="[&_a]:relative [&_a]:z-[2] px-30 pt-40 pb-40 xl:pb-[47px] whitespace-pre-line">
                <p className="text-24 leading-[1.25] tracking-[-0.025em] text-trim">“<RichText text={query} />”</p>
                {caption?.trim() && (
                  <p className="fnt-lexend mt-5 text-[length:var(--text-18-sm)] leading-[1.444] text-gray1">
                    <RichText text={caption} />
                  </p>
                )}
              </figcaption>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
