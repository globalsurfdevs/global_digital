import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type SectionLabelProps = {
  title: ReactNode;
  className?: string;
};

export default function SectionLabel({ title, className }: SectionLabelProps) {
  return (
    <div className={twMerge("flex items-center gap-3 text-gray1 ", className)}>
      <p className="text-28 uppercase leading-[1.607] text-trim">{title}</p>
      <span className="h-5 w-5 shrink-0 bg-primary" aria-hidden="true" />
    </div>
  );
}
