"use client";

import { ItemList, PageSection, TextField, Toggle, useFormFields } from "./form";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200";

function NumberField({ path, label }: { path: string; label: string }) {
  const { get, set } = useFormFields();
  return (
    <label className="flex flex-col gap-1.5 text-sm">
      <span className="font-medium text-slate-700">{label}</span>
      <input
        type="number"
        step="any"
        min={0}
        value={get(path) ?? ""}
        onChange={(event) => set(path, event.target.value === "" ? null : Number(event.target.value))}
        className={inputClass}
      />
    </label>
  );
}

const YEARS = [0, 1, 2];

/** Up to three years compared across traffic channels, in thousands of sessions. */
export default function TrafficFields() {
  const { get } = useFormFields();
  const years: (number | null)[] = get("traffic.years") || [];

  return (
    <PageSection path="traffic" name="Traffic comparison">
      <div className="grid gap-4 md:grid-cols-2">
        <TextField path="traffic.subtitle" label="Chart title" />
        <TextField path="traffic.periodText" label="Period next to chart title" placeholder="January–November 2024, 2025 and 2026" />
        <TextField path="traffic.periodLong" label="Period on each card" placeholder="January–November" />
        <TextField path="traffic.periodShort" label="Period in the colour key" placeholder="Jan–Nov" />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {YEARS.map((index) => (
          <NumberField key={index} path={`traffic.years.${index}`} label={`Year ${index + 1}`} />
        ))}
      </div>
      <ItemList path="traffic.channels" item="Channel" empty={{ name: "", values: [null, null, null], showNewBadge: false }}>
        {(item) => (
          <>
            <TextField path={`${item}.name`} label="Channel name" />
            <Toggle path={`${item}.showNewBadge`} label="Show “New” badge" />
            <div className="grid gap-4 sm:grid-cols-3 md:col-span-2">
              {YEARS.filter((index) => years[index]).map((index) => (
                <NumberField key={index} path={`${item}.values.${index}`} label={`${years[index]} (thousands)`} />
              ))}
            </div>
          </>
        )}
      </ItemList>
    </PageSection>
  );
}
