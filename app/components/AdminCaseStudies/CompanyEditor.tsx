"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { CaseStudyCompany } from "@/app/types/CaseStudyV3";
import { CASE_STUDY_V3_PATH } from "@/app/const/caseStudyV3";
import { LoadingState, SectionCard } from "@/app/components/AdminUI";
import { api, errorText, slugify } from "./api";
import { ConfirmProvider } from "./confirm";
import EditorShell from "./EditorShell";
import { MediaField, PageSection, SlugField, TextField, Toggle, useCaseStudyForm } from "./form";
import { CardServicesField, CtaFields, DigitalServicesField, IndustryField, OtherCaseStudiesFields, ResultsSectionFields, SeoFields } from "./sections";

const newCompany: Partial<CaseStudyCompany> = {
  isPublished: false,
  headlineResults: { label: "Headline results", title: "What we achieved together" },
  servicesSection: { label: "Case studies", title: "Explore the work by service" },
  otherCaseStudies: { label: "Other case studies", title: "More results from our clients" },
};

function Editor({ id }: { id?: string }) {
  const router = useRouter();
  const editor = useCaseStudyForm<Partial<CaseStudyCompany>>(newCompany);
  const { data, reset } = editor;
  const [loading, setLoading] = useState(Boolean(id));

  useEffect(() => {
    if (!id) return;
    api<{ company: CaseStudyCompany }>(`?id=${id}`)
      .then(({ company }) => {
        reset(company);
        setLoading(false);
      })
      .catch((error) => toast.error(errorText(error)));
    // Load once per record; `reset` is recreated on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const save = async () => {
    try {
      const body = { ...data, slug: data.slug || slugify(data.name || "") };
      const result = await api<{ message: string; company: CaseStudyCompany }>(
        id ? `?id=${id}` : "",
        id ? "PUT" : "POST",
        body,
      );
      reset(result.company);
      toast.success(result.message);
      if (!id) router.replace(`/admin/case-studies/${result.company._id}`);
    } catch (error) {
      toast.error(errorText(error));
    }
  };

  if (loading) return <LoadingState label="Loading case study..." />;

  return (
    <EditorShell
      title={id ? data.name || "Edit case study" : "Add case study"}
      description="Company page and its card on the listing page."
      backHref="/admin/case-studies"
      backLabel="Back to list"
      previewHref={id && data.slug ? `/api/case-studies/preview?path=/${data.slug}` : undefined}
      form={editor}
      onSave={save}
      tabs={[
        {
          key: "basics",
          label: "Basics",
          content: (
            <>
              <SectionCard title="Company" actions={<Toggle path="isPublished" label="Visible on website" />}>
                <div className="grid gap-4 md:grid-cols-2">
                  <TextField path="name" label="Company name" />
                  <SlugField basePath={CASE_STUDY_V3_PATH} saved={Boolean(id)} />
                  <IndustryField />
                  <MediaField path="logo" label="Logo" kind="logo" />
                </div>
              </SectionCard>
              <SectionCard title="Listing card">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex flex-col gap-4">
                    <MediaField path="card.image" label="Card image" />
                    <TextField
                      path="card.imageAlt"
                      label="Card image alt text (optional)"
                      placeholder={data.hero?.imageAlt?.trim() || data.name}
                      hint="Describes the image for search engines and screen readers. When empty, the banner alt text is used, then the company name."
                    />
                  </div>
                  <CardServicesField />
                </div>
              </SectionCard>
            </>
          ),
        },
        {
          key: "content",
          label: "Page content",
          content: (
            <>
              <SectionCard title="Hero">
                <div className="grid gap-4 md:grid-cols-2">
                  <MediaField path="hero.image" label="Banner image" hint="Best at 1920 × 910." />
                  <TextField
                    path="hero.imageAlt"
                    label="Banner alt text (optional)"
                    placeholder={data.name}
                    hint="Also used for this company's card in the listing and related case studies, unless the card has its own alt text. When empty, the company name is used."
                  />
                  <TextField path="hero.title" label="Page title" rows={3} />
                  <TextField path="hero.description" label="Description" rows={5} />
                  <DigitalServicesField />
                </div>
              </SectionCard>
              <ResultsSectionFields path="headlineResults" name="Headline results" />
              <PageSection
                path="servicesSection"
                name="Service cards"
                description="The cards come from this company's service pages, managed in the list."
              />
              <OtherCaseStudiesFields companyId={id} />
              <CtaFields />
            </>
          ),
        },
        { key: "seo", label: "SEO", content: <SeoFields /> },
      ]}
    />
  );
}

export default function CompanyEditor({ id }: { id?: string }) {
  return (
    <ConfirmProvider>
      <Editor id={id} />
    </ConfirmProvider>
  );
}
