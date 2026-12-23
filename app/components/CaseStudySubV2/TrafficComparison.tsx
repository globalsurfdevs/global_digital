import SectionHeading from "./SectionHeading";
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
            <div className="mt-30 flex flex-wrap items-center gap-3 md:gap-5 ">
              <h3 className="text-28 leading-[1.214285714285714] tracking-[-0.025em]">{subtitle}</h3>
              <p className="text-18 uppercase md:border-l md:border-black/20 md:pl-5 leading-[1.444444444444444] py-[10px] fnt-lexend font-light">
                January–November 2024, 2025 and 2026
              </p>
            </div>
          </div>
          <ul className="flex shrink-0 flex-wrap gap-x-5 gap-y-[10px] lg:flex-col">
            {years.map((year, i) => (
              <li key={year} className="flex items-center gap-3 xl:gap-[19px]">
                <span className={`size-4 rounded-full ${colors[i]}`} />
                <span className="text-18 leading-[1.277777777777778] text-[#1F2433] font-normal">Jan–Nov {year}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-50 grid gap-30 md:grid-cols-2 lg:grid-cols-3">
          {channels.map(({ name, values, isNew }) => {
            const max = Math.max(20, ...values.map((value) => value ?? 0));
            return (
              <article
                key={name}
                className="group rounded-[10px] border border-black/10 bg-graylight p-5 transition-colors hover:bg-primary/10 xl:p-30"
              >
                <div className="flex items-center justify-between gap-2 border-b border-black/15 pb-5">
                  <div>
                    <h3 className="text-40 leading-tight group-hover:text-primary">
                      {name}
                    </h3>
                    <p className="text-18 mt-3 uppercase text-gray1">
                      January–November
                    </p>
                  </div>
                  {isNew && (
                    <span className="rounded-full bg-primary/15 px-4 py-1 text-sm">
                      New
                    </span>
                  )}
                </div>
                <dl className="mt-5 space-y-3">
                  {years.map((year, i) => {
                    const value = values[i];
                    return (
                      <div
                        key={year}
                        className="flex items-center gap-4 xl:gap-30"
                      >
                        <dt className="text-19 text-gray1">{year}</dt>
                        <dd className="fnt-lexend flex min-w-0 flex-1 items-center gap-3 text-[length:var(--text-18-sm)] font-medium">
                          <span
                            aria-hidden="true"
                            className={`h-3.5 shrink-0 rounded-full ${colors[i]}`}
                            style={{
                              width:
                                value === null
                                  ? 1
                                  : `calc((100% - 4.5em) * ${value / max})`,
                            }}
                          />
                          {value === null ? (
                            <span className="sr-only">No data</span>
                          ) : (
                            `${value.toFixed(1)}k`
                          )}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
