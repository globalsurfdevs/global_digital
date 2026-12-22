import Link from "next/link";
import Image from "next/image";
import { caseStudyMainData } from "./data";


const {ibrTitle,title,items} = caseStudyMainData.caseStudyServicesData;

const CaseStudyServices = () => {
  return ( 
    <section className="pt-120 relative mb-120">
      <div className="container  relative">
        <div className="flex items-center gap-4 mb-[30px]">
          <p className="text-gray1 uppercase text-28 leading-[1.607142857142857]">{ibrTitle}</p>
          <span className="bg-primary block w-[20px] h-[20px]"></span>
        </div>
        <h2 className="text-60 leading-[1.083333333333333] mb-4 xl:mb-[42px]">{title}</h2>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-[30px] pb-120">
          {
            items.map((item,index)=>(
              <Link href={`/case-study-v2/bafco/${item.slug}`} key={index} className="rounded-[10px] relative overflow-hidden border border-black/10 group hover:bg-[#f6f6f6] transition-all duration-300">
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
                  <h3 className="text-30 leading-[1.333333333333333]">{item.desc}</h3>
                </div>
              </Link>
            ))
          }
        </div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-black/10" ></div>
      </div>
    </section>
   );
}
 
export default CaseStudyServices;
