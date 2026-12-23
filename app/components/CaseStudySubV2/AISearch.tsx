import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { caseStudySubData } from "./data";

export default function AISearch() {
  const { label, title, items } = caseStudySubData.aiSearch;
  return (
    <section className="pb-120">
      <div className="container">
        <SectionHeading label={label} title={title} titleClassName="text-trim" />
        <div className="mt-60 grid gap-5 md:grid-cols-3">
          {items.map(({ query, image }) => (
            <figure
              key={query}
              className="overflow-hidden rounded-[10px] border border-black/15 transition-colors hover:bg-primary/10"
            >
              <div className="relative aspect-[789/438] overflow-hidden rounded-[10px] bg-[#dfdfdf]">
                <Image
                  src={image}
                  alt={`AI answer for “${query}”`}
                  fill
                  sizes="(min-width: 768px) 30vw, 95vw"
                  className="object-contain"
                />
              </div>
              <figcaption className="px-30 pt-40 pb-40 xl:pb-[47px] text-[length:var(--text-23)] leading-tight tracking-[-0.025em] whitespace-pre-line text-trim">
                “{query}”
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
