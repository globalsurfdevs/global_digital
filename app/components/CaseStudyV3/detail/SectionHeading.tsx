import RichText from "@/app/components/common/RichText";
import ScrollReveal from "../../animations/ScrollReveal";
import { twMerge } from "tailwind-merge";
import SectionLabel from "../../common/SectionLabel";
import SectionTitle from "../../common/SectionTitle";

export default function SectionHeading({
  label,
  title,
  labelClassName,
  titleClassName,
}: {
  label: string;
  title: string;
  labelClassName?: string;
  titleClassName?: string;
}) {
  return (
    <ScrollReveal>
      <SectionLabel title={<RichText text={label} />} className={labelClassName} />
      <SectionTitle title={<RichText text={title} />} className={twMerge("mt-60", titleClassName)} />
    </ScrollReveal>
  );
}
