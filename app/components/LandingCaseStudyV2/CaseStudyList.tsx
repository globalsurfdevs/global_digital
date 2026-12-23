"use client";

import ScrollReveal from "../animations/ScrollReveal";
import { motion, useReducedMotion } from "framer-motion";
import CaseStudyCard from "./CaseStudyCard";
import { useState } from "react";
import { caseStudies as data } from "./data";

const industries = [...new Set(data.map(({ industry }) => industry))];

const CaseStudyList = () => {
  const reduced = useReducedMotion();
  const [industry, setIndustry] = useState("");
  const showAll = !industry || industry === "all";
  const caseStudies = showAll ? data : data.filter((item) => item.industry === industry);

  return (
    <section>
      <div className="container mx-auto py-4">
        <div>
          <div className="portfolio pb-[50px] lg:pb-[120px] ">
            <ScrollReveal delay={0.1} className="flex flex-wrap items-center justify-between gap-4 border-b pb-30 mb-50">
              <h3 className="text-gray1 text-18 fnt-lexend">Showing {showAll ? "all industries" : industry}</h3>
              <select
                aria-label="Filter by industry"
                value={industry}
                onChange={(event) => setIndustry(event.target.value)}
                className="h-[47px] w-[310px] max-w-full cursor-pointer appearance-none truncate rounded-[57px] border border-[#77787b] bg-white !bg-[url('/icons/case-study-filter-chevron.svg')] !bg-auto !bg-[position:right_18px_center] bg-no-repeat py-[10px] pl-[19px] pr-[44px] text-[16px] font-normal uppercase leading-[24px] text-[#77787b] focus:border-gray1 focus:outline-none focus:ring-1 focus:ring-black"
              >
                <option value="" hidden> Filter by industry </option>
                <option value="all">All industries</option>
                {industries.map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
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
