"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { CaseStudyListing } from "@/app/types/CaseStudyV3";
import { LoadingState, SectionCard } from "@/app/components/AdminUI";
import { api, errorText } from "./api";
import { ConfirmProvider } from "./confirm";
import EditorShell from "./EditorShell";
import { TextField, useCaseStudyForm } from "./form";
import { SeoFields } from "./sections";

function Editor() {
  const editor = useCaseStudyForm<CaseStudyListing>({});
  const { data, reset } = editor;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<{ listing: CaseStudyListing }>("/listing")
      .then(({ listing }) => {
        reset(listing);
        setLoading(false);
      })
      .catch((error) => toast.error(errorText(error)));
    // Load once; `reset` is recreated on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const save = async () => {
    try {
      const result = await api<{ message: string; listing: CaseStudyListing }>("/listing", "PUT", data);
      reset(result.listing);
      toast.success(result.message);
    } catch (error) {
      toast.error(errorText(error));
    }
  };

  if (loading) return <LoadingState label="Loading listing page..." />;

  return (
    <EditorShell
      title="Listing page"
      description="Heading, intro and SEO of the main case studies page."
      backHref="/admin/case-studies"
      backLabel="Back to list"
      previewHref="/api/case-studies/preview?path="
      form={editor}
      onSave={save}
      tabs={[
        {
          key: "content",
          label: "Content",
          content: (
            <SectionCard title="Hero">
              <div className="grid gap-4">
                <TextField path="title" label="Heading" />
                <TextField path="description" label="Intro text" rows={4} />
              </div>
            </SectionCard>
          ),
        },
        { key: "seo", label: "SEO", content: <SeoFields /> },
      ]}
    />
  );
}

export default function ListingEditor() {
  return (
    <ConfirmProvider>
      <Editor />
    </ConfirmProvider>
  );
}
