import ScrollReveal from "../../animations/ScrollReveal";
import SectionTitle from "../../common/SectionTitle";
import Image from "next/image";
import type { CaseStudyCompany } from "@/app/types/CaseStudyV3";

export default function HeroSection({ company }: { company: CaseStudyCompany }) {
  const { hero, name, logo, industry } = company;

  return (
    <section className="pb-120">
      {hero?.image && (
        <ScrollReveal>
          <Image
            src={hero.image}
            width={1920}
            height={910}
            alt={hero.imageAlt || ""}
            className="aspect-[1920/910] max-h-[910px] w-full object-cover"
          />
        </ScrollReveal>
      )}
      <div className="container mx-auto max-md:pt-6 md:pt-10 lg:pt-[80px]">
        <ScrollReveal className="flex flex-col items-start gap-5 border-b border-black/10 pb-6 md:gap-8 md:pb-[40px] lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-6xl">
            <h1 className="title-70">{hero?.title}</h1>
            <p className="text-19 mt-3 text-gray1 md:mt-6 fnt-lexend max-w-[68ch]">{hero?.description}</p>
          </div>
          {logo && (
            <Image
              src={logo}
              alt={name}
              width={172}
              height={47}
              className="h-auto w-[130px] shrink-0 md:w-[172px]"
            />
          )}
        </ScrollReveal>
        <ScrollReveal delay={0.1} className="flex w-full flex-col gap-5 pt-5 md:flex-row md:pt-8">
          <div>
            <SectionTitle title="Services" variant="small" className="mb-[5px]" />
            <div className="flex max-w-md flex-wrap gap-2">
              {hero?.services?.map((service) => (
                <button key={service} className="border border-primary hover:bg-primary/10 rounded-full text-19 text-black leading-[1.5] py-1.5 px-3.5 md:py-[9.5px] md:px-[17px] font-medium hover:border-primary/50 transition-all duration-200">
                  {hero.serviceNames?.find((item) => item.service === service)?.name || service}
                </button>
              ))}
            </div>
          </div>
          <div className="w-fit md:ml-auto">
            <h3 className="text-19 mb-[5px] font-medium text-[#9CA3AF] leading-[1.5]">Industry</h3>
            <p className="text-19 font-medium uppercase md:mb-[5px]">{industry}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
