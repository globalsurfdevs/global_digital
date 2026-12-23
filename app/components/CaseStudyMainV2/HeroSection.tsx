import ScrollReveal from "../animations/ScrollReveal";
import SectionTitle from "../common/SectionTitle";
import Image from "next/image";
import { caseStudyMainData } from "./data";

export default function HeroSection() {
  const { heroData, companyName } = caseStudyMainData;

  return (
    <section className="pb-120">
      <ScrollReveal>
        <Image
          src={heroData.heroImg}
          width={1920}
          height={910}
          alt=""
          className="aspect-[1920/910] max-h-[910px] w-full object-cover"
        />
      </ScrollReveal>
      <div className="container mx-auto pt-10 lg:pt-[80px]">
        <ScrollReveal className="flex flex-col gap-8 border-b border-black/10 pb-[40px] lg:flex-row lg:justify-between items-end">
          <div className="max-w-6xl">
            <h1 className="title-70">{heroData.title}</h1>
            <p className="text-19 mt-6 text-gray1 fnt-lexend max-w-[68ch]">{heroData.description}</p>
          </div>
          <Image
            src={heroData.logo}
            alt={companyName}
            width={172}
            height={47}
            className="h-auto shrink-0"
          />
        </ScrollReveal>
        <ScrollReveal delay={0.1} className="pt-8 flex w-full">
          <div>
            <SectionTitle title="Services" variant="small" className="mb-[5px]" />
            {heroData.services.map((service) => (
              <button key={service} className="border border-primary hover:bg-primary/10 rounded-full text-19 text-black leading-[1.5] py-[9.5px] px-[17px] font-normal hover:border-primary/50 transition-all duration-200">
                {service}
              </button>
            ))}
          </div>
          <div className="ml-auto w-fit">
            <h3 className="text-19 mb-[5px] font-medium text-[#9CA3AF] leading-[1.5]">Industrie</h3>
            <p className="text-19 mb-[5px] font-medium uppercase">{heroData.industrie}</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
