import ScrollReveal from "../../animations/ScrollReveal";
import SectionHeading from "./SectionHeading";
import CaseStudyVideo from "./CaseStudyVideo";
import type { CaseStudyService } from "@/app/types/CaseStudyV3";

export default function Testimonial({ label = "", title = "", description, videoType, video: upload, youtubeUrl, thumbnail }: NonNullable<CaseStudyService["testimonial"]>) {
  const video = videoType === "youtube" ? youtubeUrl : upload;
  return (
    <section className="py-120">
      <div className="container grid items-center gap-8 lg:grid-cols-[1.6fr_1fr] 2xl:grid-cols-[933px_auto] xl:gap-[6%] 2xl:gap-[100px]">
        <ScrollReveal className="relative aspect-[933/538] w-full max-w-[933px] overflow-hidden rounded-[10px] bg-[#601a14]">
          {video && <CaseStudyVideo video={video} title={title} thumbnail={thumbnail} />}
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
