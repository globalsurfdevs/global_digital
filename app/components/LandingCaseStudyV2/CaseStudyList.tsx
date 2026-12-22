"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { formatLinkForCaseStudy } from "@/app/helpers/formatLink";
import { caseStudies as data } from "./data";

const industries = [...new Set(data.map(({ industry }) => industry))];

const CaseStudyList = () => {
  const [industry, setIndustry] = useState("");
  const showAll = !industry || industry === "all";
  const caseStudies = showAll ? data : data.filter((item) => item.industry === industry);

  return (
    <section>
      <div className="container mx-auto py-4">
        <div>
          <div className="portfolio pb-[50px] lg:pb-[120px] ">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-[20px] md:pb-[30px] md:mb-[50px]">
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
            </div>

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
                    initial="hidden"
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
                    <Link
                      href={`/case-study/${formatLinkForCaseStudy(item.slug)}`}
                      className="portfolio-card group relative isolate flex min-h-[300px] flex-col overflow-hidden rounded-[10px] px-[40px] pb-[50px] pt-[40px] md:min-h-[500px]"
                    >
                      <div className="absolute inset-0 z-0 bg-[#DEDEDE] after:absolute after:inset-0 after:bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.8)_100%)]">
                        <Image
                          src={item.coverImage}
                          alt=""
                          className="h-full w-full object-cover"
                          fill
                        />
                      </div>
                      <div className="relative z-10 flex flex-1 flex-col items-start justify-between">
                        <div className="relative cursor-pointer rounded-3xl bg-gray1 px-4 py-2 duration-300 ease-in-out group-hover:-translate-x-[-3px] group-hover:bg-primary group-hover:shadow-lg">
                          <div className="uppercase text-white">
                            <p className="text-font14 text-white">
                              {item.industry}
                            </p>
                          </div>
                        </div>
                        <div className="relative grid w-full grid-cols-[minmax(0,1fr)_auto] gap-x-4 [overflow-wrap:anywhere]">
                          <Image
                            src="/icons/top-right-white-arrow.svg"
                            alt=""
                            width={20}
                            height={20}
                            className="col-start-2 h-auto w-7 self-end brightness-0 invert [grid-row:1/3] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out motion-safe:group-hover:translate-x-1.5 motion-safe:group-hover:-translate-y-1.5 motion-safe:group-focus-visible:translate-x-1.5 motion-safe:group-focus-visible:-translate-y-1.5 md:w-[20px]"
                          />
                          <h3 className="text-30 mb-1 text-white duration-200 duration-200 duration-300 ease-in-out ease-in-out ease-in-out md:mb-2">
                            {item.companyName}
                          </h3>

                          <p className="text-19 text-white">{item.categories.join(" · ")}</p>
                        </div>
                      </div>
                    </Link>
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
