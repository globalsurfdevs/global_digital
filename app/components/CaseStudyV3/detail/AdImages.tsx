import RichText, { plainText } from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import type { CaseStudyService } from "@/app/types/CaseStudyV3";

/** Ad creatives in equal frames. Each ad is shown whole, whatever its shape. */
export default function AdImages({ label = "", title = "", items = [] }: NonNullable<CaseStudyService["adImages"]>) {
  const ads = items.filter(({ image }) => image);
  return (
    <section className="py-120">
      <div className="container">
        <SectionHeading label={label} title={title} titleClassName="text-trim" />
        <div className="mt-60 grid gap-5 sm:grid-cols-3 xl:gap-30">
          {ads.map(({ image = "", imageAlt, caption }, index) => (
            <ScrollReveal as="figure" delay={(index % 3) * 0.1} key={index} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] border border-black/10 bg-graylight transition-colors duration-300 group-hover:bg-primary/10">
                <div className="absolute inset-5 sm:inset-3 lg:inset-5 xl:inset-[30px]">
                  <Image
                    src={image}
                    alt={imageAlt?.trim() || plainText(caption) || `${plainText(title)} ${index + 1}`.trim()}
                    fill
                    sizes="(min-width: 640px) 30vw, 90vw"
                    // Ads contain small text, which the default compression blurs.
                    quality={100}
                    className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.16)] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out motion-safe:group-hover:scale-[1.03]"
                  />
                </div>
              </div>
              {caption && (
                <figcaption className="mt-5 whitespace-pre-line text-24 leading-[1.25] tracking-[-0.025em]">
                  <RichText text={caption} />
                </figcaption>
              )}
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
