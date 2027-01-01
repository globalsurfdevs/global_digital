import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AdImages from "@/app/components/CaseStudyV3/detail/AdImages";
import AISearch from "@/app/components/CaseStudyV3/detail/AISearch";
import Approach from "@/app/components/CaseStudyV3/detail/Approach";
import HeroSection from "@/app/components/CaseStudyV3/detail/HeroSection";
import InsightSection from "@/app/components/CaseStudyV3/detail/InsightSection";
import KeyResults from "@/app/components/CaseStudyV3/detail/KeyResults";
import Takeaways from "@/app/components/CaseStudyV3/detail/Takeaways";
import Testimonial from "@/app/components/CaseStudyV3/detail/Testimonial";
import TrafficComparison from "@/app/components/CaseStudyV3/detail/TrafficComparison";
import OtherCaseStudies from "@/app/components/CaseStudyV3/main/OtherCaseStudies";
import ProjectCTA from "@/app/components/CaseStudyV3/main/ProjectCTA";
import { caseStudyMetadata } from "@/app/components/CaseStudyV3/metadata";
import PageExtras from "@/app/components/CaseStudyV3/PageExtras";
import FAQ from "@/app/components/PerformanceMarketing/FAQ";
import { CASE_STUDY_V3_PATH, visibleCharts } from "@/app/const/caseStudyV3";
import { getCaseStudyService } from "@/app/lib/services/case-study-v3.service";

type Props = { params: Promise<{ companyName: string; slug: string }> };

async function getData(params: Props["params"]) {
  const { companyName, slug } = await params;
  const data = await getCaseStudyService(companyName, slug);
  if (!data) notFound();
  return data;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { companyName } = await params;
  const { service } = await getData(params);
  return caseStudyMetadata(
    service.seo,
    { ...service.hero, image: service.card?.image },
    companyName,
    service.slug,
  );
}

/** A section shows when it is switched on and has content. */
const show = (section: { visible?: boolean } | undefined, content: unknown) =>
  section?.visible !== false &&
  (Array.isArray(content) ? content.length > 0 : Boolean(content));

export default async function Page({ params }: Props) {
  const { company, service, others } = await getData(params);
  const {
    keyResults,
    challenge,
    approach,
    traffic,
    adImages,
    aiSearch,
    results,
    testimonial,
    takeaways,
    faq,
    otherCaseStudies,
    cta,
  } = service;
  const video =
    testimonial?.videoType === "youtube" ? testimonial.youtubeUrl : testimonial?.video;
  const faqItems = (faq?.items || []).map(({ title = "", description = "" }) => ({
    title,
    description,
  }));

  const showFaq = show(faq, faqItems);
  const showKeyResults = show(keyResults, keyResults?.items);
  const showChallenge = show(challenge, challenge?.title);
  const showApproach = show(approach, approach?.items);
  const showTraffic = show(traffic, traffic && visibleCharts(traffic));
  const showAdImages = show(adImages, adImages?.items?.some(({ image }) => image));
  // A white section above AI search already leaves the gap; a grey or black one does not.
  const whiteAboveAiSearch =
    showTraffic || showAdImages || (showKeyResults && !showChallenge && !showApproach);

  return (
    <>
      <HeroSection company={company} service={service} />
      {showKeyResults && <KeyResults {...keyResults} />}
      {showChallenge && <InsightSection {...challenge} />}
      {showApproach && <Approach {...approach} />}
      {showTraffic && <TrafficComparison {...traffic} />}
      {showAdImages && <AdImages {...adImages} />}
      {show(aiSearch, aiSearch?.items) && <AISearch {...aiSearch} spaceAbove={!whiteAboveAiSearch} />}
      {show(results, results?.title) && <InsightSection {...results} />}
      {show(testimonial, video || testimonial?.description?.trim()) && <Testimonial {...testimonial} companyName={company.name} />}
      {show(takeaways, takeaways?.items) && <Takeaways {...takeaways} />}
      {showFaq && (
        <FAQ data={faqItems} defActive="1" fullSpace page="service" />
      )}
      {show(otherCaseStudies, others) && (
        <>
          <div className="container">
            <hr className="border-black/10" />
          </div>
          <div className="pt-120">
            <OtherCaseStudies
              label={otherCaseStudies?.label}
              title={otherCaseStudies?.title}
              companies={others}
            />
          </div>
        </>
      )}
      {show(cta, cta?.title) && <ProjectCTA {...cta} />}
      <PageExtras
        seo={service.seo}
        page={{
          path: `${CASE_STUDY_V3_PATH}/${(await params).companyName}/${service.slug}`,
          image: service.seo?.ogImage || service.card?.image,
          faq: showFaq ? faqItems : [],
        }}
      />
    </>
  );
}
