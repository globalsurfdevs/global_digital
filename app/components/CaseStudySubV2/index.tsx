import Image from "next/image";
import Link from "next/link";
import { caseStudyMainData } from "../CaseStudyMainV2/data";

export default function CaseStudySubV2({ title }: { title: string }) {
  return (
    <section className="container mx-auto py-16 lg:py-[130px]">
      <Link className="text-gray1 hover:text-primary" href="/case-study-v2/bafco">
        ← {caseStudyMainData.companyName}
      </Link>
      <h1 className="title-70 mb-10 mt-8">{title}</h1>
      <div className="relative aspect-video overflow-hidden rounded-[10px]">
        <Image src={caseStudyMainData.coverImage} alt="" fill className="object-cover" />
      </div>
    </section>
  );
}
