import { Metadata } from "next";
import LandingCaseStudy from "@/app/components/LandingCaseStudyV2";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Case Studies | Performance & Creative Results | GS Digital",
    description:
      "Explore case studies showing ROI-driven results across SEO, PPC, social and web development for Dubai clients. See measurable outcomes and approaches.",
    alternates: {
      canonical: "https://www.globalsurf.ae/case-study",
    },
  };
}

export default LandingCaseStudy;
