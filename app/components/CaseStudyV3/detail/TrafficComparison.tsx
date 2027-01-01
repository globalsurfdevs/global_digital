import type { ReactNode } from "react";
import RichText from "@/app/components/common/RichText";
import { comparesCards, visibleCharts } from "@/app/const/caseStudyV3";
import ScrollReveal from "../../animations/ScrollReveal";
import SectionHeading from "./SectionHeading";
import TrafficBar from "./TrafficBar";
import type { TrafficChart, TrafficFormat, TrafficSection } from "@/app/types/CaseStudyV3";

const HIGHLIGHT = "bg-primary";
const DARK = "bg-[#414141]";
// Oldest to newest, by number of rows, up to MAX_TRAFFIC_ROWS. The latest is always the brand colour.
const PALETTES = [
  [],
  [HIGHLIGHT],
  ["bg-[#C9CBD5]", HIGHLIGHT],
  ["bg-[#C9CBD5]", DARK, HIGHLIGHT],
  ["bg-[#C9CBD5]", "bg-[#8D8F99]", DARK, HIGHLIGHT],
  ["bg-[#C9CBD5]", "bg-[#8D8F99]", "bg-[#66686F]", DARK, HIGHLIGHT],
  ["bg-[#C9CBD5]", "bg-[#AEB1BC]", "bg-[#8D8F99]", "bg-[#66686F]", DARK, HIGHLIGHT],
];

const formatValue = (value: number, format: TrafficFormat = "thousands") => {
  if (format === "thousands") return `${value.toFixed(1)}k`;
  const text = value.toLocaleString("en-US", { maximumFractionDigits: 2 });
  return format === "percent" ? `${text}%` : text;
};

const known = (values: (number | null)[]) => values.filter((value) => value != null);

type ChartProps = {
  chart: TrafficChart;
  heading?: ReactNode;
  /** Shares the row with another chart, so its title, colour key and cards are stacked. */
  half?: boolean;
};

function Chart({ chart, heading, half = false }: ChartProps) {
  const {
    subtitle,
    periodText,
    periodLong,
    periodShort,
    channels = [],
    years = [],
    legends = [],
    highlightRow,
    otherLegend,
    source,
  } = chart;
  const highlighted = highlightRow != null && highlightRow < years.length ? highlightRow : null;
  const emphasised = highlighted ?? years.length - 1;
  const rowColors =
    highlighted === null
      ? PALETTES[years.length] || []
      : years.map((_, i) => (i === highlighted ? HIGHLIGHT : DARK));
  const legendText = (i: number) =>
    legends[i] || [periodShort, years[i]].filter(Boolean).join(" ");
  const colorKey =
    highlighted === null
      ? years.map((_, i) => ({ color: rowColors[i], text: legendText(i) }))
      : [
          { color: HIGHLIGHT, text: legendText(highlighted) },
          ...(years.length > 1 ? [{ color: DARK, text: otherLegend || "Others" }] : []),
        ];

  const compare = comparesCards(chart);
  const largest = Math.max(0, ...channels.flatMap(({ values = [] }) => known(values)));
  const longestLabel = (cards: typeof channels) =>
    Math.max(
      0,
      ...cards.flatMap(({ values = [], format }) =>
        known(values).map(
          // Short figures and "%" are wider per character, so they get one extra.
          (value) => formatValue(value, format).length + (format && format !== "thousands" ? 1 : 0),
        ),
      ),
    );

  return (
    <>
        <div className={`flex flex-col justify-between gap-5 ${half ? "" : "lg:flex-row lg:items-end"}`}>
          <div>
            {heading}
            <ScrollReveal delay={0.08} className={half ? "flex flex-col gap-1" : "mt-30 flex flex-wrap items-center gap-3 md:gap-5"}>
              <h3 className="text-28 leading-[1.214285714285714] tracking-[-0.025em]"><RichText text={subtitle} /></h3>
              {periodText && <p className={`text-18 uppercase ${half ? "" : "md:border-l md:border-black/20 md:pl-5"} leading-[1.444444444444444] py-[10px] fnt-lexend font-light`}>
                <RichText text={periodText} />
              </p>}
            </ScrollReveal>
          </div>
          <ScrollReveal as="ul" delay={0.15} className={`flex shrink-0 flex-wrap gap-x-5 gap-y-[10px] ${half ? "" : "lg:flex-col"}`}>
            {colorKey.map(({ color, text }, i) => (
              <li key={i} className="flex items-center gap-3 xl:gap-[19px]">
                <span className={`size-4 shrink-0 rounded-full ${color}`} />
                <span className="text-18 leading-[1.277777777777778] text-[#1F2433] font-normal"><RichText text={text} /></span>
              </li>
            ))}
          </ScrollReveal>
        </div>
        <div className={`grid gap-30 ${half ? "mt-30" : "mt-50 md:grid-cols-2 lg:grid-cols-3"}`}>
          {channels.map((channel, index) => {
            const { name, format, values = [], showNewBadge } = channel;
            const caption = channel.caption || periodLong;
            // Compared cards stay visibly small next to the largest one; others fill their own card.
            const max = Math.max(compare ? largest * 0.3 : 0, ...known(values));
            const labelLength = longestLabel(compare ? channels : [channel]);
            return (
              <ScrollReveal as="article" delay={(index % 3) * 0.1}
                key={index}
                className={`group rounded-[10px] border border-black/10 bg-graylight transition-colors hover:bg-primary/10 px-30 pt-30 pb-40 ${!half && channels.length === 1 ? "md:col-span-2" : ""}`}
              >
                {(name || caption || showNewBadge) && <div className="mb-4 flex items-center justify-between gap-2 border-b border-black/20 pb-4 md:mb-5 md:pb-5 xl:mb-[25px] xl:pb-[25px]">
                  <div>
                    {name && <p className="text-40 leading-[1.275] group-hover:text-primary">
                      <RichText text={name} />
                    </p>}
                    {caption && <p className="text-18 leading-[1.277777777777778] mt-[15px] uppercase text-gray1">
                      <RichText text={caption} />
                    </p>}
                  </div>
                  {showNewBadge && (
                    <span className="rounded-full bg-[#E63E312B] fnt-lexend font-normal px-[19px] py-[5px] text-18 leading-[1.444444444444444]">
                      New
                    </span>
                  )}
                </div>}
                {/* The rows share one label column, so every bar starts at the same point. */}
                <dl className="grid grid-cols-[fit-content(45%)_minmax(0,1fr)] gap-x-4 gap-y-3 xl:gap-x-30 2xl:gap-x-[32px]">
                  {years.map((year, i) => {
                    const value = values[i] ?? null;
                    return (
                      <div key={i} className="col-span-2 grid grid-cols-subgrid items-center">
                        <dt className="text-20 leading-[1.3] text-gray1"><RichText text={String(year)} /></dt>
                        <dd className="flex min-w-0 items-center gap-[14.36px] ">
                          <TrafficBar
                            color={rowColors[i]}
                            labelLength={labelLength}
                            fraction={value === null || max === 0 ? null : value / max}
                            delay={(index % 3) * 0.1 + i * 0.08 + 0.15}
                          />
                          <span className={`text-20 leading-[1.3] ${i === emphasised ? "font-bold" : "font-medium"}`}>
                            {value === null ? (
                              <span className="sr-only">No data</span>
                            ) : (
                              formatValue(value, format)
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
        {source && <ScrollReveal as="p" className="mt-30 text-sm leading-[1.5] text-gray1 xl:text-16">
          <RichText text={source} />
        </ScrollReveal>}
    </>
  );
}

export default function TrafficComparison(section: TrafficSection) {
  const { label = "", title = "" } = section;
  const charts = visibleCharts(section);
  const heading = <SectionHeading label={label} title={title} titleClassName="text-trim" />;
  return (
    <section className="py-120">
      <div className="container">
        {charts.length === 1 ? (
          <Chart chart={charts[0]} heading={heading} />
        ) : (
          <>
            {heading}
            <div className="mt-50 grid gap-x-30 gap-y-60 lg:grid-cols-2 lg:gap-y-0">
              {charts.map((item, index) => (
                // The title, cards and source line share rows, so neighbouring charts stay level.
                <div key={index} className={`lg:row-span-3 lg:grid lg:grid-rows-subgrid ${index > 1 ? "lg:mt-80" : ""}`}>
                  <Chart chart={item} half />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
