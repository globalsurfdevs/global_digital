"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { CaseStudyCompany, CaseStudyService, TrafficChart } from "@/app/types/CaseStudyV3";
import { CASE_STUDY_V3_PATH } from "@/app/const/caseStudyV3";
import { LoadingState, SectionCard } from "@/app/components/AdminUI";
import { api, errorText, slugify } from "./api";
import { ConfirmProvider } from "./confirm";
import EditorShell from "./EditorShell";
import { ChoiceField, ItemList, MediaField, PageSection, SlugField, TagsField, TextField, Toggle, useCaseStudyForm } from "./form";
import { CtaFields, InsightFields, OtherCaseStudiesFields, ResultsSectionFields, SeoFields } from "./sections";
import TrafficFields from "./TrafficFields";

const newService: Partial<CaseStudyService> = {
  isPublished: false,
  hasPage: false,
  keyResults: { label: "Key results" },
  challenge: { label: "The challenge" },
  approach: { label: "What we did", title: "Our approach" },
  traffic: { label: "Before and after" },
  adImages: { label: "Ad creatives" },
  aiSearch: { label: "AI search" },
  results: { label: "Results" },
  testimonial: { label: "Testimonial", title: "What our clients say" },
  takeaways: { label: "Takeaways" },
  otherCaseStudies: { label: "Other case studies", title: "More results from our clients" },
};

/** Row labels of a before and after chart, checked and without empty rows at the end. */
function rowLabels(chart: TrafficChart = {}) {
  const labels = (chart.years || []).map((label) => String(label ?? "").trim());
  const years = labels.filter(Boolean);
  if (
    years.every((label) => /^\d{4}$/.test(label)) &&
    years.some((year, index) => index > 0 && year <= years[index - 1])
  ) {
    throw new Error("Before and after: years must run from oldest to newest.");
  }
  if (years.length !== labels.findLastIndex(Boolean) + 1) {
    throw new Error("Before and after: fill in the row labels in order, without gaps.");
  }
  return years;
}

function Editor({ companyId, id }: { companyId: string; id?: string }) {
  const router = useRouter();
  const editor = useCaseStudyForm<Partial<CaseStudyService>>(newService);
  const { data, reset } = editor;
  const [company, setCompany] = useState<CaseStudyCompany | null>(null);

  useEffect(() => {
    Promise.all([
      api<{ company: CaseStudyCompany }>(`?id=${companyId}`),
      id ? api<{ service: CaseStudyService }>(`/services?id=${id}`) : null,
    ])
      .then(([parent, record]) => {
        if (record) reset(record.service);
        setCompany(parent.company);
      })
      .catch((error) => toast.error(errorText(error)));
    // Load once per record; `reset` is recreated on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [companyId, id]);

  const save = async () => {
    try {
      const body = {
        ...data,
        company: companyId,
        slug: data.slug || slugify(data.name || ""),
        traffic: {
          ...data.traffic,
          years: rowLabels(data.traffic),
          moreCharts: data.traffic?.moreCharts?.map((chart) => ({ ...chart, years: rowLabels(chart) })),
        },
      };
      const result = await api<{ message: string; service: CaseStudyService }>(
        id ? `/services?id=${id}` : "/services",
        id ? "PUT" : "POST",
        body,
      );
      reset(result.service);
      toast.success(result.message);
      if (!id) {
        router.replace(`/admin/case-studies/${companyId}/services/${result.service._id}`);
      }
    } catch (error) {
      toast.error(errorText(error));
    }
  };

  if (!company) return <LoadingState label="Loading service page..." />;

  return (
    <EditorShell
      title={id ? `${company.name}: ${data.name || "service"}` : `Add service page for ${company.name}`}
      description="Service card on the company page and its detail page."
      backHref="/admin/case-studies"
      backLabel="Back to list"
      previewHref={id && data.slug ? `/api/case-studies/preview?path=/${company.slug}/${data.slug}` : undefined}
      form={editor}
      onSave={save}
      tabs={[
        {
          key: "basics",
          label: "Basics",
          content: (
            <>
              <SectionCard title="Visibility">
                <div className="flex flex-col gap-4 md:flex-row md:gap-10">
                  <Toggle path="isPublished" label="Visible on website" hint="Shows this service on the company page." />
                  <Toggle path="hasPage" label="Detail page is ready" hint="When off, the card shows without a link." />
                </div>
              </SectionCard>
              <SectionCard title="Service card">
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField path="name" label="Service name" />
                  <SlugField basePath={`${CASE_STUDY_V3_PATH}/${company.slug}`} saved={Boolean(id)} />
                  <div className="flex flex-col gap-4">
                    <MediaField path="card.image" label="Card image" />
                    <TextField
                      path="card.imageAlt"
                      label="Card image alt text (optional)"
                      placeholder={`${company.name} ${data.name || ""}`.trim()}
                      hint="Describes the image for search engines and screen readers. When empty, the company and service names are used."
                    />
                  </div>
                  <TextField path="card.description" label="Card text" rows={3} />
                </div>
              </SectionCard>
            </>
          ),
        },
        {
          key: "intro",
          label: "Hero and results",
          content: (
            <>
              <SectionCard title="Hero" description="The logo comes from the company.">
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField path="hero.title" label="Page title" rows={3} />
                  <TextField path="hero.description" label="Description" rows={6} />
                  <TextField path="hero.markets" label="Markets" />
                  <TextField path="hero.period" label="Period" />
                  <TextField path="hero.dataAsOf" label="Data as of" />
                  <TagsField path="hero.services" label="Services" />
                </div>
              </SectionCard>
              <ResultsSectionFields path="keyResults" name="Key results" />
            </>
          ),
        },
        {
          key: "story",
          label: "Story",
          content: (
            <>
              <InsightFields path="challenge" name="The challenge" />
              <PageSection path="approach" name="Our approach">
                <ItemList path="approach.items" item="Step" empty={{ title: "", icon: "", description: "" }}>
                  {(item) => (
                    <>
                      <div className="space-y-4">
                        <TextField path={`${item}.title`} label="Title" />
                        <TextField path={`${item}.description`} label="Description" rows={3} />
                      </div>
                      <MediaField path={`${item}.icon`} label="Icon" kind="logo" />
                    </>
                  )}
                </ItemList>
              </PageSection>
              <InsightFields path="results" name="Results" />
            </>
          ),
        },
        {
          key: "data",
          label: "Traffic, ads and AI search",
          content: (
            <>
              <TrafficFields />
              <PageSection path="adImages" name="Ad images" description="Upload each ad as its own image. Three fit in one row.">
                <ItemList path="adImages.items" item="Ad" empty={{ image: "", imageAlt: "", caption: "" }}>
                  {(item) => (
                    <>
                      <MediaField path={`${item}.image`} label="Ad image" hint="Tall images work best. Use the original file, at least 800 pixels wide." />
                      <div className="flex flex-col gap-4">
                        <TextField path={`${item}.imageAlt`} label="Image alt text (optional)" rows={2} hint="Describes the ad for search engines and screen readers. When empty, the caption or section title is used." />
                        <TextField path={`${item}.caption`} label="Caption (optional)" rows={2} placeholder="Valentine’s collection" />
                      </div>
                    </>
                  )}
                </ItemList>
              </PageSection>
              <PageSection path="aiSearch" name="AI search answers">
                <ItemList path="aiSearch.items" item="Answer" empty={{ query: "", caption: "", image: "", imageAlt: "" }}>
                  {(item) => (
                    <>
                      <MediaField path={`${item}.image`} label="Screenshot" />
                      <div className="flex flex-col gap-4">
                        <TextField path={`${item}.query`} label="Search query" rows={2} hint="Quotation marks are added automatically." />
                        <TextField path={`${item}.caption`} label="Caption (optional)" rows={3} placeholder="Google AI Mode, UAE, 11 December 2026. The company is named among the leading brands." hint="Smaller text under the search query: the platform, the date and what the answer shows." />
                        <TextField path={`${item}.imageAlt`} label="Screenshot alt text (optional)" rows={2} hint="Describes the screenshot for search engines and screen readers. When empty, the search query is used." />
                      </div>
                    </>
                  )}
                </ItemList>
              </PageSection>
            </>
          ),
        },
        {
          key: "closing",
          label: "Testimonial and FAQ",
          content: (
            <>
              <PageSection path="testimonial" name="Testimonial" description="Appears when a video or a description is added.">
                <TextField path="testimonial.description" label="Description" rows={2} hint="Without a video, this is shown as a large quote." />
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-4">
                    <ChoiceField
                      path="testimonial.videoType"
                      label="Video source"
                      fallback="upload"
                      options={[
                        { value: "upload", label: "Upload" },
                        { value: "youtube", label: "YouTube" },
                      ]}
                    />
                    {data.testimonial?.videoType === "youtube" ? (
                      <TextField path="testimonial.youtubeUrl" label="YouTube link" placeholder="https://www.youtube.com/watch?v=..." />
                    ) : (
                      <MediaField path="testimonial.video" label="Video file" kind="video" />
                    )}
                  </div>
                  <div className="flex flex-col gap-4">
                    <MediaField path="testimonial.thumbnail" label="Video thumbnail" />
                    <TextField
                      path="testimonial.thumbnailAlt"
                      label="Thumbnail alt text (optional)"
                      placeholder={`${company.name} testimonial video`}
                      hint="Describes the thumbnail for search engines and screen readers. When empty, the company name and “testimonial video” are used."
                    />
                  </div>
                </div>
              </PageSection>
              <PageSection path="takeaways" name="Takeaways">
                <ItemList path="takeaways.items" item="Takeaway" empty={{ title: "", description: "" }}>
                  {(item) => (
                    <>
                      <TextField path={`${item}.title`} label="Title" />
                      <TextField path={`${item}.description`} label="Description" rows={3} />
                    </>
                  )}
                </ItemList>
              </PageSection>
              <PageSection
                path="faq"
                name="FAQ"
                heading={false}
                description="The FAQ schema for search engines is created from these questions automatically. There is no need to add it in the SEO tab."
              >
                <ItemList path="faq.items" item="Question" empty={{ title: "", description: "" }}>
                  {(item) => (
                    <>
                      <TextField path={`${item}.title`} label="Question" />
                      <TextField path={`${item}.description`} label="Answer" rows={3} />
                    </>
                  )}
                </ItemList>
              </PageSection>
              <OtherCaseStudiesFields companyId={companyId} />
              <CtaFields />
            </>
          ),
        },
        { key: "seo", label: "SEO", content: <SeoFields servicePage /> },
      ]}
    />
  );
}

export default function ServiceEditor(props: { companyId: string; id?: string }) {
  return (
    <ConfirmProvider>
      <Editor {...props} />
    </ConfirmProvider>
  );
}
