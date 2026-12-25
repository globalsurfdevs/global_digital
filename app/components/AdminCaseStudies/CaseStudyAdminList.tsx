"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronUp, ExternalLink, ImageIcon, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import type { CaseStudyCompany, CaseStudyService } from "@/app/types/CaseStudyV3";
import { CASE_STUDY_V3_PATH } from "@/app/const/caseStudyV3";
import {
  adminButtonClass,
  AdminLinkButton,
  EmptyState,
  LoadingState,
  PageHeader,
  SearchInput,
  matchesQuery,
} from "@/app/components/AdminUI";
import { api, errorText } from "./api";
import { ConfirmProvider, useConfirm } from "./confirm";
import IconAction from "./IconAction";

type ItemProps = {
  name: string;
  path: string;
  image?: string;
  editHref: string;
  visible: boolean;
  busy: boolean;
  onToggle: () => void;
  onDelete: () => void;
  /** Left out when the list has a single item or is being searched. */
  move?: { up?: () => void; down?: () => void };
};

function MoveButtons({ name, move, busy }: Pick<ItemProps, "name" | "move" | "busy">) {
  if (!move) return null;
  const style = "flex h-6 w-7 items-center justify-center rounded text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900 disabled:pointer-events-none disabled:opacity-30";
  return (
    <div className="flex shrink-0 flex-col">
      <button type="button" className={style} title="Move up" aria-label={`Move ${name} up`} disabled={busy || !move.up} onClick={move.up}>
        <ChevronUp className="size-4" />
      </button>
      <button type="button" className={style} title="Move down" aria-label={`Move ${name} down`} disabled={busy || !move.down} onClick={move.down}>
        <ChevronDown className="size-4" />
      </button>
    </div>
  );
}

function Thumbnail({ image, className }: { image?: string; className: string }) {
  return (
    <div className={`relative shrink-0 overflow-hidden rounded-lg bg-slate-100 ring-1 ring-inset ring-slate-200 ${className}`}>
      {image ? (
        <Image src={image} alt="" fill unoptimized className="object-cover" />
      ) : (
        <ImageIcon className="absolute inset-0 m-auto size-5 text-slate-400" aria-hidden />
      )}
    </div>
  );
}

function Actions({ name, path, editHref, visible, busy, onToggle, onDelete }: ItemProps) {
  return (
    <div className="flex shrink-0 items-center gap-1 sm:gap-2">
      <button
        type="button"
        role="switch"
        aria-checked={visible}
        aria-label={`Show ${name} on the website`}
        title={visible ? "Click to hide from the website" : "Click to show on the website"}
        disabled={busy}
        onClick={onToggle}
        className="mr-2 flex w-[92px] items-center gap-2 rounded-lg text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 disabled:opacity-60"
      >
        <span
          aria-hidden="true"
          className={`relative h-5 w-9 shrink-0 rounded-full transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-white after:shadow-sm after:transition-transform ${
            visible ? "bg-green-600 after:translate-x-4" : "bg-slate-300"
          }`}
        />
        <span className={visible ? "text-slate-700" : "text-slate-500"}>{visible ? "Visible" : "Hidden"}</span>
      </button>
      <a
        href={`/api/case-studies/preview?path=${path}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Preview ${name}`}
        className={adminButtonClass("ghost", "sm")}
      >
        <ExternalLink className="size-3.5" />
        <span className="hidden sm:inline">Preview</span>
      </a>
      <AdminLinkButton href={editHref} variant="secondary" size="sm" icon={<Pencil className="size-3.5" />}>
        Edit<span className="sr-only"> {name}</span>
      </AdminLinkButton>
      <IconAction label={`Delete ${name}`} danger disabled={busy} onClick={onDelete}>
        <Trash2 className="size-4" />
      </IconAction>
    </div>
  );
}

function CompanyHeader({ company, ...item }: ItemProps & { company: CaseStudyCompany }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-4">
        <MoveButtons {...item} />
        <Thumbnail image={item.image} className={`h-16 w-24 sm:h-20 sm:w-32 ${item.visible ? "" : "opacity-50"}`} />
        <div className="min-w-0">
          <Link href={item.editHref} className="text-lg font-semibold text-slate-900 hover:text-primary">
            {item.name}
          </Link>
          <p className="text-sm text-slate-500 [overflow-wrap:anywhere]">
            {[company.industry, `${CASE_STUDY_V3_PATH}${item.path}`].filter(Boolean).join("  ·  ")}
          </p>
          {!!company.card?.categories?.length && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {company.card.categories.map((category) => (
                <span key={category} className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                  {category}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      <Actions {...item} />
    </div>
  );
}

function ServiceRow({ hasPage, ...item }: ItemProps & { hasPage: boolean }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-3 transition-colors hover:bg-slate-50">
      <div className="flex min-w-0 items-center gap-3">
        <MoveButtons {...item} />
        <Thumbnail image={item.image} className={`h-12 w-[72px] ${item.visible ? "" : "opacity-50"}`} />
        <div className="min-w-0">
          <Link href={item.editHref} className="text-sm font-medium text-slate-900 hover:text-primary">
            {item.name}
          </Link>
          {hasPage ? (
            <p className="text-xs text-slate-500 [overflow-wrap:anywhere]">{CASE_STUDY_V3_PATH}{item.path}</p>
          ) : (
            <p className="text-xs text-amber-700">Card only: detail page not ready</p>
          )}
        </div>
      </div>
      <Actions {...item} />
    </li>
  );
}

function List() {
  const confirm = useConfirm();
  const [companies, setCompanies] = useState<CaseStudyCompany[]>([]);
  const [services, setServices] = useState<CaseStudyService[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    try {
      const data = await api<{ companies: CaseStudyCompany[]; services: CaseStudyService[] }>();
      setCompanies(data.companies);
      setServices(data.services);
      setFailed(false);
    } catch (error) {
      setFailed(true);
      toast.error(errorText(error));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const run = async (path: string, method: string, body?: unknown) => {
    setBusy(true);
    try {
      toast.success((await api(path, method, body)).message);
      await load();
    } catch (error) {
      toast.error(errorText(error));
    } finally {
      setBusy(false);
    }
  };

  const mover = (items: { _id: string }[], from: number, company?: string) => {
    if (search || items.length < 2) return undefined;
    const to = (target: number) =>
      target < 0 || target >= items.length
        ? undefined
        : () => {
            const ids = items.map(({ _id }) => _id);
            ids.splice(target, 0, ...ids.splice(from, 1));
            void run("/reorder", "POST", { ids, company });
          };
    return { up: to(from - 1), down: to(from + 1) };
  };

  const servicesOf = (company: CaseStudyCompany) =>
    services.filter((service) => service.company === company._id);
  const shown = companies.filter((company) =>
    matchesQuery(search, company.name, company.slug, company.industry, ...servicesOf(company).map(({ name }) => name)),
  );

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Case Studies"
        count={loading ? undefined : companies.length}
        description="Each company has a main page, with a detail page for each service."
        actions={
          <>
            <AdminLinkButton variant="secondary" href="/admin/case-studies/listing">
              Edit listing page
            </AdminLinkButton>
            <AdminLinkButton href="/admin/case-studies/add" icon={<Plus className="size-4" />}>
              Add case study
            </AdminLinkButton>
          </>
        }
      />
      {companies.length > 0 && (
        <SearchInput value={search} onChange={setSearch} placeholder="Search case studies" />
      )}
      {loading ? (
        <LoadingState label="Loading case studies..." />
      ) : shown.length === 0 ? (
        <EmptyState
          title={failed ? "Could not load case studies" : search ? "No matches" : "No case studies yet"}
          description={failed ? "Reload the page to try again." : search ? "Try a different search." : "Add your first case study to get started."}
        />
      ) : (
        shown.map((company, index) => {
          const children = servicesOf(company);
          return (
            <section key={company._id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <CompanyHeader
                company={company}
                name={company.name}
                path={`/${company.slug}`}
                image={company.card?.image}
                visible={Boolean(company.isPublished)}
                editHref={`/admin/case-studies/${company._id}`}
                busy={busy}
                move={mover(companies, index)}
                onToggle={() => run(`?id=${company._id}`, "PATCH", { isPublished: !company.isPublished })}
                onDelete={() =>
                  confirm({
                    title: `Delete ${company.name}?`,
                    description: `This permanently deletes the case study${children.length ? ` and its ${children.length} service page${children.length > 1 ? "s" : ""}` : ""}. To take it off the website but keep the content, switch it to Hidden instead.`,
                    confirmLabel: "Delete",
                    onConfirm: () => run(`?id=${company._id}`, "DELETE"),
                  })
                }
              />
              <div className="border-t border-slate-200 bg-slate-50 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="text-sm font-semibold text-slate-700">
                    Service pages <span className="font-normal text-slate-500">({children.length})</span>
                  </h2>
                  <AdminLinkButton
                    variant="secondary"
                    size="sm"
                    href={`/admin/case-studies/${company._id}/services/add`}
                    icon={<Plus className="size-3.5" />}
                  >
                    Add service page
                  </AdminLinkButton>
                </div>
                {!company.isPublished && children.length > 0 && (
                  <p className="mt-2 text-xs text-slate-500">
                    These are off the website while {company.name} is hidden.
                  </p>
                )}
                {children.length > 0 ? (
                  <ul className="mt-3 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
                    {children.map((service, position) => (
                      <ServiceRow
                        key={service._id}
                        name={service.name}
                        path={`/${company.slug}/${service.slug}`}
                        image={service.card?.image}
                        hasPage={Boolean(service.hasPage)}
                        visible={Boolean(service.isPublished)}
                        editHref={`/admin/case-studies/${company._id}/services/${service._id}`}
                        busy={busy}
                        move={mover(children, position, company._id)}
                        onToggle={() => run(`/services?id=${service._id}`, "PATCH", { isPublished: !service.isPublished })}
                        onDelete={() =>
                          confirm({
                            title: `Delete ${service.name}?`,
                            description: `This permanently deletes the ${company.name} service page. To keep the content, switch it to Hidden instead.`,
                            confirmLabel: "Delete",
                            onConfirm: () => run(`/services?id=${service._id}`, "DELETE"),
                          })
                        }
                      />
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm text-slate-500">No service pages yet.</p>
                )}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}

export default function CaseStudyAdminList() {
  return (
    <ConfirmProvider>
      <List />
    </ConfirmProvider>
  );
}
