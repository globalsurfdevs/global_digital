"use client";

import { Plus, Trash2 } from "lucide-react";
import { AdminButton } from "@/app/components/AdminUI";
import type { TrafficChannel } from "@/app/types/CaseStudyV3";
import { MAX_TRAFFIC_YEARS } from "@/app/const/caseStudyV3";
import { useConfirm } from "./confirm";
import IconAction from "./IconAction";
import { ItemList, PageSection, TextField, Toggle, useFormFields } from "./form";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200";

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: number | null;
  onChange: (value: number | null) => void;
}) {
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      <input
        type="number"
        step="any"
        min={0}
        value={value ?? ""}
        onChange={(event) => onChange(event.target.value === "" ? null : Number(event.target.value))}
        className={inputClass}
      />
    </label>
  );
}

const EMPTY_YEARS = [null, null, null];

/** Years compared across traffic channels, in thousands of sessions. */
export default function TrafficFields() {
  const { get, set } = useFormFields();
  const confirm = useConfirm();
  const saved: (number | null)[] = get("traffic.years") || [];
  const years = saved.length ? saved : EMPTY_YEARS;

  const setYear = (index: number, value: number | null) =>
    set("traffic.years", years.map((year, position) => (position === index ? value : year)));
  const addYear = () => {
    const last = years[years.length - 1];
    set("traffic.years", [...years, last ? last + 1 : null]);
  };
  // Channel figures are matched to years by position, so both are removed together.
  const removeYear = (index: number) => {
    const without = <T,>(items: T[]) => items.filter((_, position) => position !== index);
    const channels: TrafficChannel[] = get("traffic.channels") || [];
    const drop = () => {
      set("traffic.years", without(years));
      set("traffic.channels", channels.map((channel) => ({ ...channel, values: without(channel.values || []) })));
    };
    if (!years[index] && !channels.some(({ values }) => values?.[index] != null)) return drop();
    confirm({
      title: `Remove ${years[index] || `year ${index + 1}`}?`,
      description: "Its figures are removed from every channel too. The change applies after you save.",
      onConfirm: drop,
    });
  };

  return (
    <PageSection path="traffic" name="Traffic comparison">
      <div className="grid gap-4 md:grid-cols-2">
        <TextField path="traffic.subtitle" label="Chart title" />
        <TextField path="traffic.periodText" label="Period next to chart title" placeholder="January–November 2024, 2025 and 2026" />
        <TextField path="traffic.periodLong" label="Period on each card" placeholder="January–November" />
        <TextField path="traffic.periodShort" label="Period in the colour key" placeholder="Jan–Nov" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {years.map((year, index) => (
          <div key={index} className="flex items-end gap-1">
            <div className="min-w-0 flex-1">
              <NumberField label={`Year ${index + 1}`} value={year} onChange={(value) => setYear(index, value)} />
            </div>
            {years.length > 1 && (
              <IconAction label={`Remove year ${index + 1}`} danger onClick={() => removeYear(index)}>
                <Trash2 className="size-4" />
              </IconAction>
            )}
          </div>
        ))}
      </div>
      {years.length < MAX_TRAFFIC_YEARS && (
        <AdminButton variant="secondary" icon={<Plus className="size-4" />} onClick={addYear}>
          Add year
        </AdminButton>
      )}
      <ItemList path="traffic.channels" item="Channel" empty={{ name: "", values: [], showNewBadge: false }}>
        {(item) => (
          <>
            <TextField path={`${item}.name`} label="Channel name" />
            <Toggle path={`${item}.showNewBadge`} label="Show “New” badge" />
            <div className="grid gap-4 sm:grid-cols-3 md:col-span-2">
              {years.map((year, index) => {
                if (!year) return null;
                const path = `${item}.values.${index}`;
                return (
                  <NumberField
                    key={index}
                    label={`${year} (thousands)`}
                    value={get(path)}
                    onChange={(value) => set(path, value)}
                  />
                );
              })}
            </div>
          </>
        )}
      </ItemList>
    </PageSection>
  );
}
