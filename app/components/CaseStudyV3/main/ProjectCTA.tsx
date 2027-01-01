import RichText, { plainText } from "@/app/components/common/RichText";
import Link from "next/link";
import ScrollReveal from "../../animations/ScrollReveal";
import SectionTitle from "../../common/SectionTitle";
import type { CtaSection } from "@/app/types/CaseStudyV3";

export default function ProjectCTA({
  title,
  highlight,
  description,
  buttonText,
}: CtaSection) {
  return (
    <section className="border-b border-white/20 bg-black py-120 text-white">
      <ScrollReveal className="container">
        <SectionTitle
          title={
            <>
              <RichText text={title} /> <span className="block text-primary"><RichText text={highlight} /></span>
            </>
          }
        />
        <p className="text-18 mt-2 leading-[1.45] text-white/65"><RichText text={description} /></p>
        {/* On phones the text scales with the screen, so the longest button text stays on one line. */}
        <Link
          href="/contact-us"
          className="text-30 inline-block mt-8 rounded-full border border-primary px-6 text-center max-sm:px-4 max-sm:text-[clamp(14px,4.5vw,24px)] 3xl:pl-[38px] 3xl:pr-[37px] py-3 uppercase transition-colors duration-300 hover:bg-primary focus-visible:outline-offset-4 lg:mt-10 lg:px-12"
        >
          {plainText(buttonText)}
        </Link>
      </ScrollReveal>
    </section>
  );
}
