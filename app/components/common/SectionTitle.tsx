import type { ReactNode } from "react";

type SectionTitleProps = {
  title: ReactNode;
  variant?: "section" | "small";
  className?: string;
};

export default function SectionTitle({
  title,
  variant = "section",
  className = "",
}: SectionTitleProps) {
  const styles = variant === "small"
    ? "text-19 font-medium text-[#9CA3AF] leading-[1.5]"
    : "text-60 leading-[1.083333333333333]";

  return <h2 className={`tracking-[-0.025em] ${styles} ${className}`}>{title}</h2>;
}
