import RichText from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import SectionTitle from "../../common/SectionTitle";
import Image from "next/image";
import type { CaseStudyCompany, CaseStudyService } from "@/app/types/CaseStudyV3";

export default function HeroSection({ company, service }: { company: CaseStudyCompany; service: CaseStudyService }) {
  const { title, description, services = [], markets, period, dataAsOf } = service.hero || {};
  const { logo, name } = company;
  const facts = [
    ["Markets", markets],
    ["Period", period],
    ["Data as of", dataAsOf],
  ].filter(([, value]) => value);

  return (
    <section className="py-120 bg-graylight">
     
      <div className="container mx-auto">
        <ScrollReveal className="flex flex-col gap-8 border-b border-black/10 pb-60 lg:flex-row lg:justify-between items-end">
          <div className="">
            <h1 className="title-70 leading-[1.142857142857143] tracking-[-0.025em] max-w-[30ch]"><RichText text={title} /></h1>
            <p className="text-18 leading-[1.444444444444444] mt-40 text-gray1 fnt-lexend max-w-[85ch]"><RichText text={description} /></p>
          </div>
          {logo && <Image src={logo} alt={name} width={172} height={47} className="h-auto shrink-0 mb-[19px] mr-[13.45px]" />}
        </ScrollReveal>
        <div className="flex flex-col gap-8 pt-8 lg:pt-60 xl:flex-row xl:justify-between">
          <ScrollReveal delay={0.1} className="flex flex-wrap gap-x-8 gap-y-5 2xl:gap-x-60">
            {facts.map(([label, value]) => (
              <div key={label} className="w-fit">
                <h3 className="text-16 mb-[5px] font-medium text-gray1 leading-[1.5]">{label}</h3>
                <p className="text-19 leading-[1.48] fnt-lexend font-medium uppercase"><RichText text={value} /></p>
              </div>
            ))}
          </ScrollReveal>
          {services.length > 0 && <ScrollReveal delay={0.2} className="xl:max-w-[379px]">
            <SectionTitle title="Services" variant="small" className="mb-[5px]" />
            <div className="flex gap-[5px] flex-wrap">
              {services.map((service) => (
                <button key={service} className="border border-primary rounded-full text-19 text-black leading-[1.5] py-[9.5px] px-[17px] font-normal hover:bg-primary/10 transition-all duration-200">
                  {service}
                </button>
              ))}
            </div>
          </ScrollReveal>}
        </div>
      </div>
    </section>
  );
}
