import RichText, { plainText } from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import SectionHeading from "./SectionHeading";
import CaseStudyVideo from "./CaseStudyVideo";
import type { CaseStudyService } from "@/app/types/CaseStudyV3";

type Props = NonNullable<CaseStudyService["testimonial"]> & { companyName: string };

export default function Testimonial({ companyName, label = "", title = "", description, videoType, video: upload, youtubeUrl, thumbnail, thumbnailAlt }: Props) {
  const video = videoType === "youtube" ? youtubeUrl : upload;

  // Without a video, the quote itself takes the main space.
  if (!video) {
    return (
      <section className="py-120">
        <div className="container grid gap-y-8 lg:grid-cols-[1fr_1.6fr] lg:gap-x-[6%]">
          <SectionHeading label={label} title={title} titleClassName="text-trim" />
          <ScrollReveal delay={0.12} className="border-l-2 border-primary pl-5 md:pl-30 lg:self-end">
            <blockquote className="text-40 whitespace-pre-line leading-[1.35] tracking-[-0.025em] text-black">
              <RichText text={description} />
            </blockquote>
          </ScrollReveal>
        </div>
      </section>
    );
  }

  return (
    <section className="py-120">
      <div className="container grid items-center gap-8 lg:grid-cols-[1.6fr_1fr] 2xl:grid-cols-[933px_auto] xl:gap-[6%] 2xl:gap-[100px]">
        <ScrollReveal className="relative aspect-[933/538] w-full max-w-[933px] overflow-hidden rounded-[10px] bg-[#601a14]">
          <CaseStudyVideo
            video={video}
            title={plainText(title)}
            thumbnail={thumbnail}
            thumbnailAlt={thumbnailAlt?.trim() || `${companyName} testimonial video`}
          />
        </ScrollReveal>
        <div className="max-w-[460px]">
          <SectionHeading label={label} title={title} titleClassName="text-trim" />
          <ScrollReveal as="p" delay={0.12} className="fnt-lexend mt-40 text-[length:var(--text-18-sm)] leading-[1.444] text-gray1">
            <RichText text={description} />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
