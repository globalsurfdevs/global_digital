import { notFound } from "next/navigation";
import CaseStudySubV2 from "@/app/components/CaseStudySubV2";
import { caseStudyMainData } from "@/app/components/CaseStudyMainV2/data";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = caseStudyMainData.serviceCards.find((card) => card.slug === slug);
  if (!service) notFound();

  return <CaseStudySubV2 title={service.name} />;
}
