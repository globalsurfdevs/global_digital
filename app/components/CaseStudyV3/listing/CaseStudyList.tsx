"use client";

import ScrollReveal from "../../animations/ScrollReveal";
import { motion, useReducedMotion } from "framer-motion";
import CaseStudyCard from "./CaseStudyCard";
import IndustryDropdown from "./IndustryDropdown";
import { useState } from "react";
import type { CaseStudyCardData } from "@/app/types/CaseStudyV3";

type Props = {
  data: CaseStudyCardData[];
  /** Portfolio industry groups with the industries they contain. */
  industries: { name: string; subCategories: string[] }[];
};

const CaseStudyList = ({ data, industries }: Props) => {
  const reduced = useReducedMotion();
  const [industry, setIndustry] = useState("");
  const showAll = !industry;
  const group = industries.find(({ name }) => name === industry);
  const caseStudies = showAll
    ? data
    : data.filter((item) => group?.subCategories.includes(item.industry || ""));

  return (
    <section>
      <div className="container mx-auto py-4">
        <div>
          <div className="portfolio pb-[50px] lg:pb-[120px] ">
            <ScrollReveal delay={0.1} className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-b pb-30 mb-50">
              <h3 className="text-gray1 text-18 fnt-lexend">Showing {showAll ? "all industries" : industry}</h3>
              <IndustryDropdown
                options={industries.map(({ name }) => name)}
                value={industry}
                onChange={setIndustry}
              />
            </ScrollReveal>

            {/* Case Study Items */}
            <div className="flex flex-col items-center gap-8 lg:grid lg:grid-cols-2 lg:gap-8 lg:gap-y-12">
              {caseStudies.length === 0 && (
                <p className="col-span-full">No case studies found.</p>
              )}
              {caseStudies.length > 0 &&
                caseStudies.map((item) => (
                  <motion.div
                    key={item.slug}
                    className="w-full"
                    initial={reduced ? false : "hidden"}
                    animate={reduced ? { opacity: 1, y: 0, transition: { duration: 0 } } : undefined}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={{
                      hidden: { opacity: 0, y: 50 },
                      visible: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 1.3, ease: "easeOut" },
                      },
                    }}
                  >
                    <CaseStudyCard item={item} />
                  </motion.div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyList;
