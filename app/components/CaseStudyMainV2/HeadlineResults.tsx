import { caseStudyMainData } from "./data";

const {title,ibrTitle,items} = caseStudyMainData.headlineResultsData 
const HeadlineResults = () => {
  return ( 
    <section className="py-120 bg-black">
      <div className="container"> 
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_2fr] 2xl:grid-cols-[502px_904px] gap-5 xl:gap-20 2xl:gap-[214px]">
          <div>
            <div className="flex items-center gap-4">
              <p className="text-gray1 uppercase text-28 leading-[1.607142857142857]">{ibrTitle}</p>
              <span className="bg-primary block w-[20px] h-[20px]"></span>
            </div>
            <h2 className="text-white text-60 leading-[1.083333333333333] mt-[30px] -tracking-[0.025em]">{title}</h2>
          </div>
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-80">
            {
              items.map((item,index)=>(
                <div className="flex flex-col gap-y-4 xl:gap-y-[17px] border-b border-white/20 pb-5 xl:pb-[35px]" key={index}>
                  <h3 className="text-primary text-60 leading-[1.083333333333333] -tracking-[2.5%] uppercase">{item.number}</h3>
                  <p className="text-white/80 uppercase text-18 leading-[1.444444444444444]" dangerouslySetInnerHTML={{ __html: item.desc }}></p>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </section>
   );
}
 
export default HeadlineResults;