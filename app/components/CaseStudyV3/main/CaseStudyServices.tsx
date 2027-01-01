import RichText, { plainText } from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import SectionTitle from "../../common/SectionTitle";
import SectionLabel from "../../common/SectionLabel";
import Link from "next/link";
import Image from "next/image";
import { CASE_STUDY_V3_PATH } from "@/app/const/caseStudyV3";
import type { CaseStudyCompany, CaseStudyService } from "@/app/types/CaseStudyV3";

type Props = {
  company: CaseStudyCompany;
  services: CaseStudyService[];
  /** False when nothing but the call to action follows, so no divider is needed. */
  divider: boolean;
};

const CaseStudyServices = ({ company, services, divider }: Props) => {
  const { label = "", title } = company.servicesSection || {};
  return ( 
    <section className={`pt-120 relative ${divider ? "mb-120" : ""}`}>
      <div className="container  relative">
        <ScrollReveal>
          <SectionLabel title={<RichText text={label} />} className="mb-60 gap-4" />
          <SectionTitle title={<RichText text={title} />} className="mb-60 text-trim" />
        </ScrollReveal>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-[30px] pb-120">
          {
            services.map((item,index)=>(
              <ScrollReveal key={item.slug} delay={index * 0.1}>
                <CardShell href={item.hasPage ? `${CASE_STUDY_V3_PATH}/${company.slug}/${item.slug}` : undefined}>
                  {item.card?.image && <Image src={item.card.image} alt={item.card.imageAlt?.trim() || `${company.name} ${item.name}`} width={1000} height={400} className="rounded-[10px]" />}
                  <div className="pt-50 pb-60 px-40 transition-all duration-300">
                   <div className="flex pb-50">
                      <button className="btn-static-outline-transparent group-hover:border-primary group-hover:text-white group-hover:bg-primary">{item.name}</button>
                      {item.hasPage && <Image
                        src="/icons/top-right-arrow-primary.svg"
                        alt=""
                        width={26.5}
                        height={26.5}
                        className="ml-auto h-auto w-[15px] xl:w-auto motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-1.5 motion-safe:group-hover:-translate-y-1.5 motion-safe:group-focus-visible:translate-x-1.5 motion-safe:group-focus-visible:-translate-y-1.5"
                      />}
                   </div>
                    <h3 className="text-30 leading-[1.333333333333333] tracking-[-0.025em]">
                      {/* A card with a page is itself a link, and links cannot be nested. */}
                      {item.hasPage ? plainText(item.card?.description) : <RichText text={item.card?.description} />}
                    </h3>
                  </div>
                </CardShell>
              </ScrollReveal>
            ))
          }
        </div>
      {divider && <div className="absolute bottom-0 left-0 w-full h-px bg-black/20" ></div>}
      </div>
    </section>
   );
}
 
/** A service without a finished detail page keeps its card but is not clickable. */
function CardShell({ href, children }: { href?: string; children: React.ReactNode }) {
  const className = "block h-full rounded-[10px] relative overflow-hidden border border-black/10 group hover:bg-[#f6f6f6] transition-all duration-300";
  return href ? (
    <Link href={href} className={className}>{children}</Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

export default CaseStudyServices;
