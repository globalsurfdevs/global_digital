"use client";

import { Plus, Trash2 } from "lucide-react";
import { AdminButton } from "@/app/components/AdminUI";
import type { TrafficChannel, TrafficFormat } from "@/app/types/CaseStudyV3";
import { comparesCards, MAX_TRAFFIC_ROWS } from "@/app/const/caseStudyV3";
import { useConfirm } from "./confirm";
import IconAction from "./IconAction";
import { ChoiceField, ItemList, PageSection, TextField, Toggle, useFormFields } from "./form";

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200";
const labelClass = "font-medium text-slate-700 dark:text-slate-200";

const FORMATS: { value: TrafficFormat; label: string }[] = [
  { value: "number", label: "Full number (19,497)" },
  { value: "thousands", label: "Thousands (20.0k)" },
  { value: "percent", label: "Percent (36%)" },
];
const UNITS: Record<TrafficFormat, string> = { number: "", thousands: " (thousands)", percent: " (%)" };

const EMPTY_ROWS = ["", ""];

function Input({
  label,
  value,
  placeholder,
  number,
  onChange,
}: {
  label: string;
  value?: string | number | null;
  placeholder?: string;
  number?: boolean;
  onChange: (value: string) => void;
}) {
  return (
    <label className="flex min-w-0 flex-1 flex-col gap-1.5 text-sm">
      <span className={labelClass}>{label}</span>
      <input
        {...(number && { type: "number", step: "any", min: 0 })}
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
      />
    </label>
  );
}

/** One chart: rows compared on every card, such as years or before and after, and each card's figures. */
function ChartFields({ path: base }: { path: string }) {
  const { get, set } = useFormFields();
  const confirm = useConfirm();
  const saved: (string | number | null)[] = get(`${base}.years`) || [];
  const rows = (saved.length ? saved : EMPTY_ROWS).map((label) => String(label ?? ""));
  const legends: string[] = get(`${base}.legends`) || [];
  const highlight: number | null = get(`${base}.highlightRow`) ?? null;
  const periodShort: string = get(`${base}.periodShort`) || "";

  const setRow = (index: number, value: string) =>
    set(`${base}.years`, rows.map((label, position) => (position === index ? value : label)));
  const setLegend = (index: number, value: string) =>
    set(`${base}.legends`, rows.map((_, position) => (position === index ? value : legends[position] || "")));
  const addRow = () => {
    const last = rows[rows.length - 1];
    set(`${base}.years`, [...rows, /^\d{4}$/.test(last) ? String(Number(last) + 1) : ""]);
  };
  // Figures and colour key texts are matched to rows by position, so all are removed together.
  const removeRow = (index: number) => {
    const without = <T,>(items: T[]) => items.filter((_, position) => position !== index);
    const channels: TrafficChannel[] = get(`${base}.channels`) || [];
    const drop = () => {
      set(`${base}.years`, without(rows));
      set(`${base}.legends`, without(legends));
      set(`${base}.channels`, channels.map((channel) => ({ ...channel, values: without(channel.values || []) })));
      if (highlight === index) set(`${base}.highlightRow`, null);
      else if (highlight !== null && highlight > index) set(`${base}.highlightRow`, highlight - 1);
    };
    if (!rows[index] && !channels.some(({ values }) => values?.[index] != null)) return drop();
    confirm({
      title: `Remove ${rows[index] || `row ${index + 1}`}?`,
      description: "Its figures are removed from every card too. The change applies after you save.",
      onConfirm: drop,
    });
  };

  return (
    <div className="space-y-5 md:col-span-2">
      <div className="grid gap-4 md:grid-cols-2">
        <TextField path={`${base}.subtitle`} label="Chart title" />
        <TextField path={`${base}.periodText`} label="Period next to chart title" placeholder="January–November 2024, 2025 and 2026" />
        <TextField path={`${base}.periodLong`} label="Caption on every card" placeholder="January–November" hint="A card can have its own caption instead." />
        <TextField path={`${base}.periodShort`} label="Period in the colour key" placeholder="Jan–Nov" hint="Added before each row label." />
      </div>
      <div className="space-y-3">
        {rows.map((label, index) => (
          <div key={index} className="flex items-end gap-3">
            <Input
              label={`Row ${index + 1}`}
              value={label}
              placeholder={["2025 or Before", "2026 or After"][index]}
              onChange={(value) => setRow(index, value)}
            />
            <Input
              label="Colour key text (optional)"
              value={legends[index]}
              placeholder={[periodShort, label].filter(Boolean).join(" ")}
              onChange={(value) => setLegend(index, value)}
            />
            {rows.length > 1 && (
              <IconAction label={`Remove row ${index + 1}`} danger onClick={() => removeRow(index)}>
                <Trash2 className="size-4" />
              </IconAction>
            )}
          </div>
        ))}
        <span className="block text-xs text-slate-500">
          Years, months, “Before” and “After”, or channel names. Put the oldest first.
        </span>
      </div>
      {rows.length < MAX_TRAFFIC_ROWS && (
        <AdminButton variant="secondary" icon={<Plus className="size-4" />} onClick={addRow}>
          Add row
        </AdminButton>
      )}
      <div className="grid gap-4 md:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-sm">
          <span className={labelClass}>Red row</span>
          <select
            value={highlight ?? ""}
            onChange={(event) =>
              set(`${base}.highlightRow`, event.target.value === "" ? null : Number(event.target.value))
            }
            className={`${inputClass} h-10`}
          >
            <option value="">Last row, with the others in greys</option>
            {rows.map((label, index) =>
              label ? (
                <option key={index} value={index}>
                  Only “{label}”, with the others in dark grey
                </option>
              ) : null,
            )}
          </select>
        </label>
        {highlight !== null && (
          <TextField path={`${base}.otherLegend`} label="Colour key text for the other rows" placeholder="Others" />
        )}
      </div>
      <ItemList path={`${base}.channels`} item="Card" empty={{ name: "", caption: "", format: "number", values: [], showNewBadge: false, visible: true }}>
        {(item) => (
          <>
            <TextField path={`${item}.name`} label="Card title" placeholder="Organic search" />
            <TextField path={`${item}.caption`} label="Caption (optional)" placeholder={get(`${base}.periodLong`) || "Full year · Sessions"} />
            <ChoiceField path={`${item}.format`} label="Number format" options={FORMATS} fallback="thousands" />
            <div className="flex flex-wrap items-start gap-x-8 gap-y-3">
              <Toggle path={`${item}.visible`} label="Show this card" hint="Off: hidden on the website, kept here." fallback />
              <Toggle path={`${item}.showNewBadge`} label="Show “New” badge" />
            </div>
            <div className="grid gap-4 sm:grid-cols-3 md:col-span-2">
              {rows.map((label, index) => {
                if (!label) return null;
                const path = `${item}.values.${index}`;
                const format: TrafficFormat = get(`${item}.format`) || "thousands";
                return (
                  <Input
                    key={index}
                    number
                    label={`${label}${UNITS[format]}`}
                    value={get(path)}
                    onChange={(value) => set(path, value === "" ? null : Number(value))}
                  />
                );
              })}
            </div>
          </>
        )}
      </ItemList>
      <Toggle
        path={`${base}.compareCards`}
        label="Compare cards with each other"
        hint="On: a card with small figures gets short bars. Off: the longest bar fills its own card. Keep off when cards measure different things."
        fallback={comparesCards(get(base) || {})}
      />
      <TextField path={`${base}.source`} label="Source line (optional)" placeholder="Source: Google Analytics 4." hint="Small grey text under the cards." />
    </div>
  );
}

export default function TrafficFields() {
  return (
    <PageSection path="traffic" name="Before and after">
      <ChartFields path="traffic" />
      <div className="space-y-3 border-t border-slate-200 pt-5">
        <div>
          <span className="block text-sm font-semibold text-slate-900">More charts</span>
          <span className="block text-xs text-slate-500">
            For data with different rows, such as months next to channels. Shown under the chart above.
          </span>
        </div>
        <ItemList path="traffic.moreCharts" item="Chart" empty={{ years: [], channels: [] }}>
          {(chart) => <ChartFields path={chart} />}
        </ItemList>
      </div>
    </PageSection>
  );
}
