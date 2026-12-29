"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Plus, Trash2, X } from "lucide-react";
import { AdminButton, SectionCard } from "@/app/components/AdminUI";
import { ImageUploader } from "@/components/ui/image-uploader";
import { slugify } from "./api";
import { useConfirm } from "./confirm";
import IconAction from "./IconAction";

// Loaded only when a video field is shown: it brings the Dropbox client with it.
const VideoUploader = dynamic(
  () => import("@/components/ui/video-uploader").then((module) => module.VideoUploader),
  { ssr: false },
);

type Data = Record<string, any>;
type Form = {
  get: (path: string) => any;
  set: (path: string, value: unknown) => void;
};

const FormContext = createContext<Form>({ get: () => undefined, set: () => {} });
export const useFormFields = () => useContext(FormContext);

const getPath = (data: Data, path: string) =>
  path.split(".").reduce<any>((value, key) => value?.[key], data);

function setPath(data: any, [key, ...rest]: string[], value: unknown): any {
  const copy = Array.isArray(data) ? [...data] : { ...data };
  copy[key] = rest.length ? setPath(copy[key], rest, value) : value;
  return copy;
}

/** Form state addressed by path, for example `hero.title` or `faq.items.0.title`. */
export function useCaseStudyForm<T extends object>(initial: T) {
  const [data, setData] = useState<T>(initial);
  const [dirty, setDirty] = useState(false);
  const form = useMemo<Form>(
    () => ({
      get: (path) => getPath(data, path),
      set: (path, value) => {
        setDirty(true);
        setData((current) => setPath(current, path.split("."), value));
      },
    }),
    [data],
  );
  const reset = (next: T) => {
    setData(next);
    setDirty(false);
  };
  return { data, form, dirty, reset };
}

export const FormProvider = FormContext.Provider;

/** Asks before leaving with unsaved changes, for tab closes and in-app links. */
export function useUnsavedWarning(dirty: boolean) {
  const confirm = useConfirm();
  const router = useRouter();

  useEffect(() => {
    if (!dirty) return;
    const onUnload = (event: BeforeUnloadEvent) => event.preventDefault();
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      if (
        !link?.href ||
        link.target === "_blank" ||
        link.origin !== window.location.origin ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey
      )
        return;
      event.preventDefault();
      event.stopPropagation();
      confirm({
        title: "Leave without saving?",
        description: "Your unsaved changes will be lost.",
        confirmLabel: "Leave page",
        onConfirm: () => router.push(link.pathname + link.search),
      });
    };
    window.addEventListener("beforeunload", onUnload);
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("beforeunload", onUnload);
      document.removeEventListener("click", onClick, true);
    };
  }, [dirty, confirm, router]);
}

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 hover:border-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200";
const labelClass = "text-sm font-medium text-slate-700 dark:text-slate-200";

type FieldProps = { path: string; label: string; hint?: string };

const Hint = ({ children }: { children?: ReactNode }) =>
  children ? <span className="text-xs text-slate-500">{children}</span> : null;

export function TextField({
  path,
  label,
  hint,
  rows,
  placeholder,
  format,
}: FieldProps & {
  rows?: number;
  placeholder?: string;
  format?: (value: string) => string;
}) {
  const { get, set } = useFormFields();
  const props = {
    value: get(path) ?? "",
    placeholder,
    onChange: (event: { target: { value: string } }) =>
      set(path, format ? format(event.target.value) : event.target.value),
    className: inputClass,
  };
  return (
    <label className="flex flex-col gap-1.5">
      <span className={labelClass}>{label}</span>
      {rows ? <textarea rows={rows} {...props} /> : <input {...props} />}
      <Hint>{hint}</Hint>
    </label>
  );
}

/** URL slug with a button that builds it from the name. */
export function SlugField({ basePath, saved }: { basePath: string; saved: boolean }) {
  const { get, set } = useFormFields();
  const confirm = useConfirm();
  const slug: string = get("slug") || "";
  const generated = slugify(get("name") || "");

  const generate = () => {
    const apply = () => set("slug", generated);
    if (!saved || !slug) return apply();
    confirm({
      title: "Replace the URL slug?",
      description: `“${slug}” becomes “${generated}”. Existing links to this page will stop working after you save.`,
      confirmLabel: "Replace",
      onConfirm: apply,
    });
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="case-study-slug" className={labelClass}>
        URL slug
      </label>
      <div className="flex gap-2">
        <input
          id="case-study-slug"
          value={slug}
          onChange={(event) => set("slug", event.target.value)}
          placeholder={generated || "url-slug"}
          className={inputClass}
        />
        <AdminButton
          variant="secondary"
          onClick={generate}
          disabled={!generated || generated === slug}
        >
          Generate
        </AdminButton>
      </div>
      <Hint>
        {basePath}/{slug || generated || "…"}. Changing it breaks existing links.
      </Hint>
    </div>
  );
}

export function Toggle({
  path,
  label,
  hint,
  fallback = false,
}: FieldProps & { fallback?: boolean }) {
  const { get, set } = useFormFields();
  return (
    <label className="flex cursor-pointer items-center gap-2.5">
      <input
        type="checkbox"
        role="switch"
        className="peer sr-only"
        checked={get(path) ?? fallback}
        onChange={(event) => set(path, event.target.checked)}
      />
      <span
        aria-hidden="true"
        className="relative h-5 w-9 shrink-0 rounded-full bg-slate-300 transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-green-600 peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-slate-400"
      />
      <span className="flex flex-col">
        <span className={labelClass}>{label}</span>
        <Hint>{hint}</Hint>
      </span>
    </label>
  );
}

export function MediaField({
  path,
  label,
  hint,
  kind = "image",
}: FieldProps & { kind?: "image" | "logo" | "video" }) {
  const { get, set } = useFormFields();
  const confirm = useConfirm();
  const [version, setVersion] = useState(0);
  const value: string = get(path) || "";

  const change = (url: string) => {
    if (url || !value) return set(path, url);
    // The uploader clears itself first, so remount it until removal is confirmed.
    setVersion((current) => current + 1);
    confirm({
      title: `Remove ${label.toLowerCase()}?`,
      description: "It will disappear from the page after you save.",
      onConfirm: () => set(path, ""),
    });
  };

  return (
    <div className="flex flex-col gap-1.5">
      <span className={labelClass}>{label}</span>
      {kind === "video" ? (
        <VideoUploader key={version} value={value} onChange={change} />
      ) : (
        <div className={value ? "max-w-[240px]" : undefined}>
          <ImageUploader
            key={version}
            value={value}
            onChange={change}
            isLogo={kind === "logo"}
          />
        </div>
      )}
      <Hint>{hint}</Hint>
    </div>
  );
}

/** Pick one option; used to choose which related field is shown. */
export function ChoiceField({
  path,
  label,
  options,
  fallback,
}: FieldProps & { options: { value: string; label: string }[]; fallback: string }) {
  const { get, set } = useFormFields();
  const current = get(path) ?? fallback;
  return (
    <fieldset className="flex flex-col gap-1.5">
      <legend className={`${labelClass} mb-1.5`}>{label}</legend>
      <div className="inline-flex w-fit rounded-lg border border-slate-300 bg-slate-100 p-1">
        {options.map((option) => (
          <label
            key={option.value}
            className={`cursor-pointer rounded-md px-4 py-1.5 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-slate-400 ${
              current === option.value
                ? "bg-white text-slate-900 shadow-sm"
                : "text-slate-500 hover:text-slate-900"
            }`}
          >
            <input
              type="radio"
              name={path}
              className="sr-only"
              checked={current === option.value}
              onChange={() => set(path, option.value)}
            />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export type OptionGroup = { label: string; options: { value: string; nested?: boolean }[] };

const sameText = (a: string, b: string) => a.toLowerCase() === b.toLowerCase();

/** List of short labels: typed in, or picked from a select when `groups` is given. */
export function TagsField({
  path,
  label,
  hint,
  placeholder,
  groups,
}: FieldProps & { placeholder?: string; groups?: OptionGroup[] }) {
  const { get, set } = useFormFields();
  const confirm = useConfirm();
  const id = useId();
  const [text, setText] = useState("");
  const tags: string[] = get(path) || [];

  const isAdded = (tag: string) => tags.some((item) => sameText(item, tag));
  const addTag = (tag: string) => {
    if (tag && !isAdded(tag)) set(path, [...tags, tag]);
  };
  const add = () => {
    addTag(text.trim());
    setText("");
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 py-1 pl-3 pr-1.5 text-sm text-slate-700"
            >
              {tag}
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                className="rounded-full p-0.5 text-slate-500 hover:bg-red-100 hover:text-red-600"
                onClick={() =>
                  confirm({
                    title: `Remove “${tag}”?`,
                    description: "The change applies after you save.",
                    onConfirm: () =>
                      set(
                        path,
                        tags.filter((item) => item !== tag),
                      ),
                  })
                }
              >
                <X className="size-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}
      {groups ? (
        <select
          id={id}
          value=""
          onChange={(event) => addTag(event.target.value)}
          className={`${inputClass} h-10`}
        >
          <option value="">{placeholder}</option>
          {groups.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.options.map(({ value, nested }) => (
                <option key={value} value={value} disabled={isAdded(value)}>
                  {nested ? `\u00a0\u00a0\u00a0– ${value}` : value}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      ) : (
        <div className="flex gap-2">
          <input
            id={id}
            value={text}
            onChange={(event) => setText(event.target.value)}
            onBlur={add}
            onKeyDown={(event) => {
              if (event.key !== "Enter") return;
              event.preventDefault();
              add();
            }}
            placeholder="Type and press Enter"
            className={inputClass}
          />
          <AdminButton variant="secondary" onClick={add}>
            Add
          </AdminButton>
        </div>
      )}
      <Hint>{hint}</Hint>
    </div>
  );
}

const hasContent = (value: unknown): boolean =>
  value && typeof value === "object"
    ? Object.values(value).some(hasContent)
    : typeof value === "string"
      ? value.trim() !== ""
      : value !== undefined && value !== null && value !== false;

/** Repeating items with move, add and confirmed remove. */
export function ItemList({
  path,
  item,
  empty,
  max,
  children,
}: {
  path: string;
  item: string;
  empty: unknown;
  max?: number;
  children: (path: string, index: number) => ReactNode;
}) {
  const { get, set } = useFormFields();
  const confirm = useConfirm();
  const items: unknown[] = get(path) || [];

  const move = (from: number, to: number) => {
    const next = [...items];
    next.splice(to, 0, ...next.splice(from, 1));
    set(path, next);
  };
  const remove = (index: number) => {
    const drop = () =>
      set(
        path,
        items.filter((_, position) => position !== index),
      );
    if (!hasContent(items[index])) return drop();
    confirm({
      title: `Remove ${item.toLowerCase()} ${index + 1}?`,
      description: "The change applies after you save.",
      onConfirm: drop,
    });
  };

  return (
    <div className="space-y-4">
      {items.map((_, index) => (
        <div key={index} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              {item} {index + 1}
            </span>
            <div className="flex">
              <IconAction label="Move up" disabled={index === 0} onClick={() => move(index, index - 1)}>
                <ArrowUp className="size-4" />
              </IconAction>
              <IconAction label="Move down" disabled={index === items.length - 1} onClick={() => move(index, index + 1)}>
                <ArrowDown className="size-4" />
              </IconAction>
              <IconAction label={`Remove ${item.toLowerCase()}`} danger onClick={() => remove(index)}>
                <Trash2 className="size-4" />
              </IconAction>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">{children(`${path}.${index}`, index)}</div>
        </div>
      ))}
      {(!max || items.length < max) && (
        <AdminButton
          variant="secondary"
          icon={<Plus className="size-4" />}
          onClick={() => set(path, [...items, empty])}
        >
          Add {item.toLowerCase()}
        </AdminButton>
      )}
    </div>
  );
}

/** Card for one page section, with its own show/hide switch. */
export function PageSection({
  path,
  name,
  description,
  heading = true,
  children,
}: {
  path: string;
  name: string;
  description?: string;
  heading?: boolean;
  children?: ReactNode;
}) {
  return (
    <SectionCard
      title={name}
      description={description}
      actions={<Toggle path={`${path}.visible`} label="Show section" fallback />}
    >
      <div className="space-y-5">
        {heading && (
          <div className="grid gap-4 md:grid-cols-2">
            <TextField path={`${path}.label`} label="Small label" />
            <TextField path={`${path}.title`} label="Heading" />
          </div>
        )}
        {children}
      </div>
    </SectionCard>
  );
}
