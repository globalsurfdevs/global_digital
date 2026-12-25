"use client";

import { useState, type ReactNode } from "react";
import { AdminButton, AdminLinkButton, AdminTabs, PageHeader } from "@/app/components/AdminUI";
import { FormProvider, useCaseStudyForm, useUnsavedWarning } from "./form";

type Props = {
  title: string;
  description?: string;
  backHref: string;
  backLabel: string;
  previewHref?: string;
  form: ReturnType<typeof useCaseStudyForm<any>>;
  tabs: { key: string; label: string; content: ReactNode }[];
  onSave: () => Promise<void>;
};

/** Shared layout for the case study editors: header, tabs and a fixed save bar. */
export default function EditorShell({
  title,
  description,
  backHref,
  backLabel,
  previewHref,
  form: { form, dirty },
  tabs,
  onSave,
}: Props) {
  const [active, setActive] = useState(tabs[0].key);
  const [saving, setSaving] = useState(false);
  useUnsavedWarning(dirty);

  const save = async () => {
    setSaving(true);
    try {
      await onSave();
    } finally {
      setSaving(false);
    }
  };

  return (
    <FormProvider value={form}>
      <div className="flex flex-col gap-6">
        <PageHeader
          title={title}
          description={description}
          actions={
            <>
              <AdminLinkButton variant="secondary" href={backHref}>
                {backLabel}
              </AdminLinkButton>
              {previewHref && (
                <a
                  href={previewHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Preview
                </a>
              )}
            </>
          }
        />
        <div className="[&>[role=tablist]]:overflow-y-hidden">
          <AdminTabs tabs={tabs} active={active} onChange={setActive} />
        </div>
        <div className="flex flex-col gap-5">
          {tabs.find((tab) => tab.key === active)?.content}
        </div>
        <div className="sticky bottom-4 z-10 flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-3 pl-5 shadow-lg">
          <span className={`text-sm ${dirty ? "font-medium text-amber-700" : "text-slate-500"}`}>
            {dirty ? "You have unsaved changes" : "No unsaved changes"}
          </span>
          <AdminButton onClick={save} disabled={saving || !dirty}>
            {saving ? "Saving…" : "Save changes"}
          </AdminButton>
        </div>
      </div>
    </FormProvider>
  );
}
