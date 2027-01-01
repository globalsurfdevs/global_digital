import Image from "next/image";
import Link from "next/link";
import { CASE_STUDY_V3_PATH } from "@/app/const/caseStudyV3";
import type { CaseStudyCardData } from "@/app/types/CaseStudyV3";

type Props = {
  item: CaseStudyCardData;
  compact?: boolean;
};

export default function CaseStudyCard({ item, compact = false }: Props) {
  const layout = compact
    ? "min-h-[300px] rounded-md p-5 xl:min-h-[332px] xl:p-[30px]"
    : "min-h-[300px] rounded-[10px] px-[40px] pb-[50px] pt-[40px] md:min-h-[500px]";

  return (
    <Link
      href={`${CASE_STUDY_V3_PATH}/${item.slug}`}
      className={`portfolio-card group relative isolate flex flex-col overflow-hidden ${layout}`}
    >
      <div className="absolute inset-0 z-0 bg-[#DEDEDE] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.8)_100%)]">
        {item.card?.image && (
          <Image
            src={item.card.image}
            alt={item.card.imageAlt?.trim() || item.hero?.imageAlt?.trim() || item.name}
            className="h-full w-full object-cover"
            fill
          />
        )}
      </div>
      <div className="relative z-10 flex flex-1 flex-col items-start justify-between gap-6">
        <div className="relative cursor-pointer rounded-3xl bg-gray1 px-4 py-2 duration-300 ease-in-out group-hover:-translate-x-[-3px] group-hover:bg-primary group-hover:shadow-lg">
          <div className="uppercase text-white">
            <p className="text-font14 text-white">
              {item.industry}
            </p>
          </div>
        </div>
        <div className="relative grid w-full grid-cols-[minmax(0,1fr)_auto] gap-x-4 [overflow-wrap:anywhere]">
          <Image
            src="/icons/top-right-white-arrow.svg"
            alt=""
            width={20}
            height={20}
            className="col-start-2 h-auto w-7 self-end brightness-0 invert [grid-row:1/3] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-1.5 motion-safe:group-hover:-translate-y-1.5 motion-safe:group-focus-visible:translate-x-1.5 motion-safe:group-focus-visible:-translate-y-1.5 md:w-[20px]"
          />
          <h3 className="text-30 mb-1 text-white md:mb-2">
            {item.name}
          </h3>

          <p className="text-19 text-white">{item.card?.categories?.join(" · ")}</p>
        </div>
      </div>
    </Link>
  );
}
