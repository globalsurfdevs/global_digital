import ScrollReveal from "../animations/ScrollReveal";
import SectionTitle from "../common/SectionTitle";
import SectionLabel from "../common/SectionLabel";
import { caseStudyMainData } from "./data";

const {title,ibrTitle,items} = caseStudyMainData.headlineResultsData 
const HeadlineResults = () => {
  return ( 
    <section className="py-120 bg-black">
      <div className="container"> 
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_2fr] 2xl:grid-cols-[502px_904px] gap-5 xl:gap-20 2xl:gap-[214px]">
          <ScrollReveal>
            <SectionLabel title={ibrTitle} className="gap-4" />
            <SectionTitle title={title} className="mt-60 text-white text-trim" />
          </ScrollReveal>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-80">
            {
              items.map((item,index)=>(
                <ScrollReveal delay={(index % 2) * 0.1} className="flex flex-col gap-y-4 xl:gap-y-[25px] border-b border-white/20 pb-5 xl:pb-[35px]" key={index}>
                  <h3 className="text-primary text-60 leading-[1.083333333333333] -tracking-[2.5%] uppercase text-trim">{item.number}</h3>
                  <p className="text-white/80 uppercase text-18 leading-[1.444444444444444]" dangerouslySetInnerHTML={{ __html: item.desc }}></p>
                </ScrollReveal>
              ))
            }
          </div>
        </div>
      </div>
    </section>
   );
}
 
export default HeadlineResults;
