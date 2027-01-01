"use client";

import { useEffect, useState } from "react";
import { Check, Pencil } from "lucide-react";
import { SectionCard } from "@/app/components/AdminUI";
import { api, errorText } from "./api";
import { ItemList, MediaField, PageSection, TagsField, TextField, useFormFields, type OptionGroup } from "./form";
import { toast } from "sonner";

const LINE_BREAK_HINT = "Press Enter where you want a line break on the page.";

export const ResultsSectionFields = ({ path, name }: { path: string; name: string }) => (
  <PageSection path={path} name={name}>
    <ItemList path={`${path}.items`} item="Result" empty={{ number: "", text: "" }}>
      {(item) => (
        <>
          <TextField path={`${item}.number`} label="Figure" placeholder="+82%" />
          <TextField path={`${item}.text`} label="Description" rows={3} hint={LINE_BREAK_HINT} />
        </>
      )}
    </ItemList>
  </PageSection>
);

export const InsightFields = ({ path, name }: { path: string; name: string }) => (
  <PageSection path={path} name={name}>
    <TextField path={`${path}.highlight`} label="Highlighted text (optional)" hint="Shown in red before the heading, for example 40%+." />
    <TextField path={`${path}.description`} label="Description" rows={5} />
  </PageSection>
);

export const CtaFields = () => (
  <PageSection path="cta" name="Call to action" heading={false}>
    <div className="grid gap-4 md:grid-cols-2">
      <TextField path="cta.title" label="Heading" />
      <TextField path="cta.highlight" label="Highlighted line" />
      <TextField path="cta.description" label="Description" rows={3} />
      <TextField path="cta.buttonText" label="Button text" hint="Links to the Contact us page." />
    </div>
  </PageSection>
);

/** Industries are shared with the portfolio section and managed there. */
export function IndustryField() {
  const { get, set } = useFormFields();
  const [groups, setGroups] = useState<{ _id: string; name: string; subCategories?: { name: string }[] }[]>([]);
  const value: string = get("industry") || "";

  useEffect(() => {
    fetch("/api/industries")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((data) => setGroups(data.categories || []))
      .catch(() => toast.error("Could not load industries."));
  }, []);

  const known = groups.some(({ subCategories }) => subCategories?.some(({ name }) => name === value));
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Industry</span>
      <select
        value={value}
        onChange={(event) => set("industry", event.target.value)}
        className="h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 shadow-sm hover:border-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
      >
        <option value="">Select industry</option>
        {value && !known && <option value={value}>{value}</option>}
        {groups.map(({ _id, name, subCategories }) => (
          <optgroup key={_id} label={name}>
            {subCategories?.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </optgroup>
        ))}
      </select>
      <span className="text-xs text-slate-500">Same list as the portfolio section. The group is used by the listing filter.</span>
    </label>
  );
}

/** Names of the portfolio's digital services, managed in the portfolio section. */
function useDigitalServices() {
  const [services, setServices] = useState<string[]>([]);

  useEffect(() => {
    fetch("/api/categories")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then(({ categories }) => setServices(categories.map(({ name }: { name: string }) => name).filter(Boolean)))
      .catch(() => toast.error("Could not load digital services."));
  }, []);

  return services;
}

/** Services on the company page, chosen from the portfolio's digital services and managed there. */
export function DigitalServicesField() {
  const { get, set } = useFormFields();
  const services = useDigitalServices();
  const [editing, setEditing] = useState("");
  const path = "hero.services";
  const selected: string[] = get(path) || [];
  const customNames: { service: string; name: string }[] = get("hero.serviceNames") || [];

  /** Used on this case study only. An empty name goes back to the shared one. */
  const rename = (service: string, name: string) => {
    const others = customNames.filter((item) => item.service !== service);
    set("hero.serviceNames", name ? [...others, { service, name }] : others);
  };
  const toggle = (service: string, checked: boolean) => {
    set(path, checked ? [...selected, service] : selected.filter((item) => item !== service));
    if (checked) return;
    rename(service, "");
    setEditing("");
  };

  // A selected service that was since renamed stays listed so it can be unticked.
  const options = [...new Set([...services, ...selected])];
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className="mb-1.5 text-sm font-medium text-slate-700 dark:text-slate-200">Digital Services</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((service) => {
          const checked = selected.includes(service);
          const customName = customNames.find((item) => item.service === service)?.name || "";
          const isEditing = checked && editing === service;
          return (
            <div key={service} className="h-fit rounded-lg border border-slate-200 text-sm">
              <div className="flex items-stretch">
                <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 p-3">
                  <input type="checkbox" checked={checked} onChange={(event) => toggle(service, event.target.checked)} />
                  <span className="min-w-0 break-words">
                    {service}
                    {customName && !isEditing && (
                      <span className="block text-xs text-slate-500">Shown as “{customName}”</span>
                    )}
                  </span>
                </label>
                {checked && (
                  <button
                    type="button"
                    title={isEditing ? "Done" : "Change name on this page"}
                    aria-label={isEditing ? `Finish renaming ${service}` : `Change name of ${service} on this page`}
                    aria-expanded={isEditing}
                    onClick={() => setEditing(isEditing ? "" : service)}
                    className="flex w-10 shrink-0 items-center justify-center rounded-r-lg border-l border-slate-200 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    {isEditing ? <Check className="size-4" /> : <Pencil className="size-3.5" />}
                  </button>
                )}
              </div>
              {isEditing && (
                <div className="border-t border-slate-200 p-3">
                  <input
                    autoFocus
                    aria-label={`Name of ${service} on this page`}
                    value={customName}
                    placeholder={service}
                    onChange={(event) => rename(service, event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key !== "Enter") return;
                      event.preventDefault();
                      setEditing("");
                    }}
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
                  />
                  <span className="mt-1.5 block text-xs text-slate-500">Changes the name on this case study only. Leave empty to use the original.</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <span className="text-xs text-slate-500">Same list as the portfolio section. Shown under “Services” on the company page.</span>
    </fieldset>
  );
}

type MenuServices = {
  data: { name: string; services: { name: string; subServices: string[] }[] }[];
  otherSubServices: string[];
};

/** Services on the listing card, chosen from the website's menu services and their sub-services. */
export function CardServicesField() {
  const [groups, setGroups] = useState<OptionGroup[]>([]);

  useEffect(() => {
    fetch("/api/navigation-services")
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then(({ data, otherSubServices }: MenuServices) => {
        const menu: OptionGroup[] = data.map(({ name, services }) => ({
          label: name,
          options: services.flatMap((service) => [
            { value: service.name },
            ...service.subServices.map((value) => ({ value, nested: true })),
          ]),
        }));
        const other = { label: "Other sub-services", options: otherSubServices.map((value) => ({ value })) };
        setGroups(other.options.length ? [...menu, other] : menu);
      })
      .catch(() => toast.error("Could not load services."));
  }, []);

  return (
    <TagsField
      path="card.categories"
      label="Services on the card"
      placeholder="Select a service to add"
      hint="Services from the website menu, with their sub-services below them. Shown on the card in this order."
      groups={groups}
    />
  );
}

export function OtherCaseStudiesFields({ companyId }: { companyId?: string }) {
  const { get, set } = useFormFields();
  const [companies, setCompanies] = useState<{ _id: string; name: string; isPublished?: boolean }[]>([]);
  const path = "otherCaseStudies.items";
  const selected: string[] = get(path) || [];

  useEffect(() => {
    api<{ companies: typeof companies }>()
      .then((data) => setCompanies(data.companies))
      .catch((error) => toast.error(errorText(error)));
  }, []);

  const choices = companies.filter(({ _id }) => _id !== companyId);
  return (
    <PageSection
      path="otherCaseStudies"
      name="Other case studies"
      description="Appears only when at least one selected case study is visible."
    >
      {choices.length === 0 ? (
        <p className="text-sm text-slate-500">There are no other case studies to choose yet.</p>
      ) : (
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {choices.map(({ _id, name, isPublished }) => (
            <label key={_id} className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 p-3 text-sm">
              <input
                type="checkbox"
                checked={selected.includes(_id)}
                onChange={(event) =>
                  set(path, event.target.checked ? [...selected, _id] : selected.filter((id) => id !== _id))
                }
              />
              {name}
              {!isPublished && <span className="text-xs text-slate-500">(hidden)</span>}
            </label>
          ))}
        </div>
      )}
    </PageSection>
  );
}

/** `servicePage`: the page fills in its FAQ schema and the address and image of its article. */
export const SeoFields = ({ servicePage = false }: { servicePage?: boolean }) => (
  <>
    <SectionCard title="Search results" description="Left empty, the page title and description are used.">
      <div className="grid gap-4 md:grid-cols-2">
        <TextField path="seo.metaTitle" label="Meta title" hint="“| GS Digital” is added automatically." />
        <TextField path="seo.metaDescription" label="Meta description" rows={3} />
      </div>
    </SectionCard>
    <SectionCard title="Social sharing" description="Optional. Used when the page is shared on social media.">
      <div className="grid gap-4 md:grid-cols-2">
        <TextField path="seo.ogTitle" label="Open Graph title" />
        <TextField path="seo.ogDescription" label="Open Graph description" rows={3} />
        <MediaField path="seo.ogImage" label="Open Graph image" />
        <TextField path="seo.ogImageAlt" label="Open Graph image alt text" />
        <TextField path="seo.twitterTitle" label="X (Twitter) title" />
        <TextField path="seo.twitterDescription" label="X (Twitter) description" rows={3} />
        <MediaField path="seo.twitterImage" label="X (Twitter) image" />
      </div>
    </SectionCard>
    <SectionCard title="Structured data" description="Optional JSON-LD, without the script tag.">
      <TextField
        path="seo.schema"
        label="JSON-LD"
        rows={6}
        hint={
          servicePage
            ? "Do not add FAQ schema here. It is created automatically from the questions in the “Testimonial and FAQ” tab, and any FAQPage block in this box is ignored. The page address and image of an Article are also filled in automatically."
            : undefined
        }
      />
    </SectionCard>
  </>
);
