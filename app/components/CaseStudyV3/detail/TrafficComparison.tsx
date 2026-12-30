import RichText from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import SectionHeading from "./SectionHeading";
import TrafficBar from "./TrafficBar";
import type { TrafficSection } from "@/app/types/CaseStudyV3";

// Oldest to newest, one for each of MAX_TRAFFIC_YEARS.
const colors = [
  "bg-[#D8B9A9]",
  "bg-[#8FA3BF]",
  "bg-[#7A7F8E]",
  "bg-[#C9CBD5]",
  "bg-[#414141]",
  "bg-primary",
];

const formatValue = (value: number) => `${value.toFixed(1)}k`;

export default function TrafficComparison({
  label = "",
  title = "",
  subtitle,
  periodText,
  periodLong,
  periodShort,
  channels = [],
  years = [],
}: TrafficSection) {
  // The latest year always gets the brand colour.
  const yearColors = colors.slice(-years.length);
  // Keeps small channels visibly small next to the largest one.
  const largest = Math.max(
    0,
    ...channels.flatMap(({ values = [] }) => values.map((value) => value ?? 0)),
  );
  const labelLength = formatValue(largest).length;
  return (
    <section className="py-120">
      <div className="container">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <SectionHeading label={label} title={title} titleClassName="text-trim" />
            <ScrollReveal delay={0.08} className="mt-30 flex flex-wrap items-center gap-3 md:gap-5 ">
              <h3 className="text-28 leading-[1.214285714285714] tracking-[-0.025em]"><RichText text={subtitle} /></h3>
              {periodText && <p className="text-18 uppercase md:border-l md:border-black/20 md:pl-5 leading-[1.444444444444444] py-[10px] fnt-lexend font-light">
                <RichText text={periodText} />
              </p>}
            </ScrollReveal>
          </div>
          <ScrollReveal as="ul" delay={0.15} className="flex shrink-0 flex-wrap gap-x-5 gap-y-[10px] lg:flex-col">
            {years.map((year, i) => (
              <li key={year} className="flex items-center gap-3 xl:gap-[19px]">
                <span className={`size-4 rounded-full ${yearColors[i]}`} />
                <span className="text-18 leading-[1.277777777777778] text-[#1F2433] font-normal"><RichText text={periodShort} /> {year}</span>
              </li>
            ))}
          </ScrollReveal>
        </div>
        <div className="mt-50 grid gap-30 md:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ name, values = [], showNewBadge }, index) => {
            const max = Math.max(largest * 0.3, ...values.map((value) => value ?? 0));
            return (
              <ScrollReveal as="article" delay={(index % 3) * 0.1}
                key={index}
                className="group rounded-[10px] border border-black/10 bg-graylight transition-colors hover:bg-primary/10 px-30 pt-30 pb-40"
              >
                <div className="flex items-center justify-between gap-2 border-b border-black/20 pb-4 md:pb-5 xl:pb-[25px]">
                  <div>
                    <h3 className="text-40 leading-[1.275] group-hover:text-primary">
                      <RichText text={name} />
                    </h3>
                    <p className="text-18 leading-[1.277777777777778] mt-[15px] uppercase text-gray1">
                      <RichText text={periodLong} />
                    </p>
                  </div>
                  {showNewBadge && (
                    <span className="rounded-full bg-[#E63E312B] fnt-lexend font-normal px-[19px] py-[5px] text-18 leading-[1.444444444444444]">
                      New
                    </span>
                  )}
                </div>
                <dl className="mt-4 md:mt-5 xl:mt-[25px] space-y-3">
                  {years.map((year, i) => {
                    const value = values[i] ?? null;
                    return (
                      <div key={year} className="flex items-center gap-4 xl:gap-30 2xl:gap-[32px]" >
                        <dt className="text-20 leading-[1.3] text-gray1">{year}</dt>
                        <dd className="flex min-w-0 flex-1 items-center gap-[14.36px] ">
                          <TrafficBar
                            color={yearColors[i]}
                            labelLength={labelLength}
                            fraction={value === null || max === 0 ? null : value / max}
                            delay={(index % 3) * 0.1 + i * 0.08 + 0.15}
                          />
                          <span className={`text-20 leading-[1.3] ${i === years.length - 1 ? "font-bold" : "font-medium"}`}>
                            {value === null ? (
                              <span className="sr-only">No data</span>
                            ) : (
                              formatValue(value)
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
