import ScrollReveal from "../animations/ScrollReveal";
import SectionTitle from "../common/SectionTitle";
import SectionLabel from "../common/SectionLabel";
import Link from "next/link";
import Image from "next/image";
import { caseStudyMainData } from "./data";


const {ibrTitle,title,items} = caseStudyMainData.caseStudyServicesData;

const CaseStudyServices = () => {
  return ( 
    <section className="pt-120 relative mb-120">
      <div className="container  relative">
        <ScrollReveal>
          <SectionLabel title={ibrTitle} className="mb-60 gap-4" />
          <SectionTitle title={title} className="mb-60 text-trim" />
        </ScrollReveal>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-[30px] pb-120">
          {
            items.map((item,index)=>(
              <ScrollReveal key={item.slug} delay={index * 0.1}>
                <Link href={`/case-study-v2/bafco/${item.slug}`} className="block h-full rounded-[10px] relative overflow-hidden border border-black/10 group hover:bg-[#f6f6f6] transition-all duration-300">
                  <Image src={item.img} alt="" width={1000} height={400} className="rounded-[10px]" />
                  <div className="pt-50 pb-60 px-40 transition-all duration-300">
                   <div className="flex pb-50">
                      <button className="btn-static-outline-transparent group-hover:border-primary group-hover:text-white group-hover:bg-primary">{item.csname}</button>
                      <Image
                        src="/icons/top-right-arrow-primary.svg"
                        alt=""
                        width={26.5}
                        height={26.5}
                        className="ml-auto h-auto w-[15px] xl:w-auto motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-1.5 motion-safe:group-hover:-translate-y-1.5 motion-safe:group-focus-visible:translate-x-1.5 motion-safe:group-focus-visible:-translate-y-1.5"
                      />
                   </div>
                    <h3 className="text-30 leading-[1.333333333333333] tracking-[-0.025em]">{item.desc}</h3>
                  </div>
                </Link>
              </ScrollReveal>
            ))
          }
        </div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-black/20" ></div>
      </div>
    </section>
   );
}
 
export default CaseStudyServices;
