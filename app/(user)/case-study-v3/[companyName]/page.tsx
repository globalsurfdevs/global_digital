import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyServices from "@/app/components/CaseStudyV3/main/CaseStudyServices";
import HeadlineResults from "@/app/components/CaseStudyV3/main/HeadlineResults";
import HeroSection from "@/app/components/CaseStudyV3/main/HeroSection";
import OtherCaseStudies from "@/app/components/CaseStudyV3/main/OtherCaseStudies";
import ProjectCTA from "@/app/components/CaseStudyV3/main/ProjectCTA";
import { caseStudyMetadata } from "@/app/components/CaseStudyV3/metadata";
import PageExtras from "@/app/components/CaseStudyV3/PageExtras";
import { getCaseStudyCompany } from "@/app/lib/services/case-study-v3.service";

type Props = { params: Promise<{ companyName: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await getCaseStudyCompany((await params).companyName);
  if (!data) notFound();
  const { seo, hero, card, slug } = data.company;
  return caseStudyMetadata(seo, { ...hero, image: hero?.image || card?.image }, slug);
}

export default async function Page({ params }: Props) {
  const data = await getCaseStudyCompany((await params).companyName);
  if (!data) notFound();

  const { company, services, others, serviceLinks } = data;
  const { headlineResults, servicesSection, otherCaseStudies, cta } = company;
  const showOthers = otherCaseStudies?.visible !== false && others.length > 0;

  return (
    <>
      <HeroSection company={company} serviceLinks={serviceLinks} />
      {headlineResults?.visible !== false && !!headlineResults?.items?.length && (
        <HeadlineResults {...headlineResults} />
      )}
      {servicesSection?.visible !== false && services.length > 0 && (
        <CaseStudyServices company={company} services={services} divider={showOthers} />
      )}
      {showOthers && (
        <OtherCaseStudies
          label={otherCaseStudies?.label}
          title={otherCaseStudies?.title}
          companies={others}
        />
      )}
      {cta?.visible !== false && cta?.title && <ProjectCTA {...cta} />}
      <PageExtras seo={company.seo} />
    </>
  );
}
