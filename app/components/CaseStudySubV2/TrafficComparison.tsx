import ScrollReveal from "../animations/ScrollReveal";
import SectionHeading from "./SectionHeading";
import TrafficBar from "./TrafficBar";
import { caseStudySubData } from "./data";

const colors = ["bg-[#C9CBD5]", "bg-[#414141]", "bg-primary"];

export default function TrafficComparison() {
  const { label, title, subtitle, channels, years } = caseStudySubData.traffic;
  return (
    <section className="py-120">
      <div className="container">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <SectionHeading label={label} title={title} titleClassName="text-trim" />
            <ScrollReveal delay={0.08} className="mt-30 flex flex-wrap items-center gap-3 md:gap-5 ">
              <h3 className="text-28 leading-[1.214285714285714] tracking-[-0.025em]">{subtitle}</h3>
              <p className="text-18 uppercase md:border-l md:border-black/20 md:pl-5 leading-[1.444444444444444] py-[10px] fnt-lexend font-light">
                January–November 2024, 2025 and 2026
              </p>
            </ScrollReveal>
          </div>
          <ScrollReveal as="ul" delay={0.15} className="flex shrink-0 flex-wrap gap-x-5 gap-y-[10px] lg:flex-col">
            {years.map((year, i) => (
              <li key={year} className="flex items-center gap-3 xl:gap-[19px]">
                <span className={`size-4 rounded-full ${colors[i]}`} />
                <span className="text-18 leading-[1.277777777777778] text-[#1F2433] font-normal">Jan–Nov {year}</span>
              </li>
            ))}
          </ScrollReveal>
        </div>
        <div className="mt-50 grid gap-30 md:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ name, values, isNew }, index) => {
            const max = Math.max(20, ...values.map((value) => value ?? 0));
            return (
              <ScrollReveal as="article" delay={(index % 3) * 0.1}
                key={name}
                className="group rounded-[10px] border border-black/10 bg-graylight transition-colors hover:bg-primary/10 px-30 pt-30 pb-40"
              >
                <div className="flex items-center justify-between gap-2 border-b border-black/20 pb-4 md:pb-5 xl:pb-[25px]">
                  <div>
                    <h3 className="text-40 leading-[1.275] group-hover:text-primary">
                      {name}
                    </h3>
                    <p className="text-18 leading-[1.277777777777778] mt-[15px] uppercase text-gray1">
                      January–November
                    </p>
                  </div>
                  {isNew && (
                    <span className="rounded-full bg-[#E63E312B] fnt-lexend font-normal px-[19px] py-[5px] text-18 leading-[1.444444444444444]">
                      New
                    </span>
                  )}
                </div>
                <dl className="mt-4 md:mt-5 xl:mt-[25px] space-y-3">
                  {years.map((year, i) => {
                    const value = values[i];
                    return (
                      <div key={year} className="flex items-center gap-4 xl:gap-30 2xl:gap-[32px]" >
                        <dt className="text-20 leading-[1.3] text-gray1">{year}</dt>
                        <dd className="flex min-w-0 flex-1 items-center gap-[14.36px] ">
                          <TrafficBar
                            color={colors[i]}
                            fraction={value === null ? null : value / max}
                            delay={(index % 3) * 0.1 + i * 0.08 + 0.15}
                          />
                          <span className={`text-20 leading-[1.3] ${year === 2026 ? "font-bold" : "font-medium"}`}>
                            {value === null ? (
                              <span className="sr-only">No data</span>
                            ) : (
                              `${value.toFixed(1)}k`
                            )}
                          </span>
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
