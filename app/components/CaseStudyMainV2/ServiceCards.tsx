import Image from "next/image";
import Link from "next/link";
import { caseStudyMainData } from "./data";

export default function ServiceCards() {
  return (
    <div className="mt-10 grid gap-8 lg:grid-cols-2">
      {caseStudyMainData.serviceCards.map((service) => (
        <Link
          key={service.slug}
          href={`/case-study-v2/bafco/${service.slug}`}
          className="group relative flex min-h-[300px] items-end justify-between gap-4 overflow-hidden rounded-[10px] p-8 text-white"
        >
          <Image src={caseStudyMainData.coverImage} alt="" fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80" />
          <h2 className="relative text-30">{service.name}</h2>
          <Image
            src="/icons/top-right-white-arrow.svg"
            alt=""
            width={20}
            height={20}
            className="relative motion-safe:transition-transform motion-safe:group-hover:translate-x-1.5 motion-safe:group-hover:-translate-y-1.5"
          />
        </Link>
      ))}
    </div>
  );
}
