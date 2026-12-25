"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  options: string[];
  /** Empty when no industry is selected. */
  value: string;
  onChange: (value: string) => void;
};

/** Same dropdown design as the portfolio page. */
export default function IndustryDropdown({ options, value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className="relative w-[310px] max-w-full">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
        className="flex h-[47px] w-full items-center gap-[10px] rounded-[57px] border border-[#77787B] bg-white px-[20px] text-[16px] uppercase leading-[1.5] text-[#77787B]"
      >
        <span className="flex-1 truncate text-left">{value || "Filter by industry"}</span>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/drop-down-arrow.svg"
          alt=""
          className={`h-[8px] w-auto shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 max-h-[220px] w-full overflow-y-auto rounded-2xl border border-[#E5E5E5] bg-white shadow-lg md:max-h-[300px]">
          {["", ...options].map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={option === value}
              onClick={() => {
                onChange(option);
                setOpen(false);
              }}
              className={`w-full px-[20px] py-[11.5px] text-left text-[16px] leading-[1.5] transition-colors hover:bg-[#F2F2F2] ${
                option === value ? "font-medium text-black" : "text-[#77787B]"
              }`}
            >
              {option || "All Industries"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
