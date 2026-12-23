import ScrollReveal from "../animations/ScrollReveal";
import Image from "next/image";
import SectionHeading from "./SectionHeading";
import YtVideo from "../Portfolio-details/YtVideo";
import { caseStudySubData } from "./data";

export default function Testimonial() {
  const { label, title, description, video, thumbnail } =
    caseStudySubData.testimonial;
  return (
    <section className="py-120">
      <div className="container grid items-center gap-8 lg:grid-cols-[1.6fr_1fr] 2xl:grid-cols-[933px_auto] xl:gap-[6%] 2xl:gap-[100px]">
        <ScrollReveal className="relative aspect-[933/538] w-full max-w-[933px] overflow-hidden rounded-[10px] bg-[#601a14]">
          <YtVideo
            inline
            video={video}
            title={title}
            thumbnail={thumbnail}
            overlayColor="#00000099"
            playIcon={
              <Image
                src="/images/case-studies/vdo-play-icon.svg"
                alt=""
                width={14}
                height={15}
              />
            }
          />
        </ScrollReveal>
        <div className="max-w-[460px]">
          <SectionHeading label={label} title={title} titleClassName="text-trim" />
          <ScrollReveal as="p" delay={0.12} className="fnt-lexend mt-40 text-[length:var(--text-18-sm)] leading-[1.444] text-gray1">
            {description}
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
