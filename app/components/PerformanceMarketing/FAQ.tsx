"use client";

import RichText, { plainText } from "@/app/components/common/RichText";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import arrowactive from "@/public/assets/logos/arr-active.svg";
import arrowdown from "@/public/assets/logos/arr-down.svg";
import { Collapse } from "react-collapse";
// import { Lexend } from "next/font/google";
// const lexend = Lexend({
//   subsets: ["latin"],
//   weight: ["300", "400", "500", "600", "700"],
// });
import { motion, AnimatePresence } from "framer-motion";
type PartnerDataType = {
  title: string;
  description: string;
};

type PartnerListProps = {
  data: PartnerDataType[];
  sections?: PartnerDataType[]; // alias
  subp?: string;
  bgcolor?: string;
  title?: string;
  py?: string;
  defActive?: string;
  initialCount?: number;
  fullSpace?: boolean;
  page?: string;
};
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { y: 20 },
  visible: { y: 0 },
};

const FAQ: React.FC<PartnerListProps> = ({
  data,
  sections,
  subp,
  bgcolor,
  title,
  defActive,
  initialCount,
  fullSpace,
  page,
  py,
}) => {
  const items = data ?? sections ?? [];
  const getDefaultOpenIndex = (value?: string) => {
    const parsedValue = Number.parseInt(value ?? "", 10);

    if (
      Number.isNaN(parsedValue) ||
      parsedValue < 1 ||
      parsedValue > items.length
    ) {
      return null;
    }

    return parsedValue - 1;
  };

  const [open, setOpen] = useState<number | null>(() =>
    getDefaultOpenIndex(defActive),
  );
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setOpen(getDefaultOpenIndex(defActive));
  }, [defActive, items.length]);

  const toggle = (itemIndex: number) => {
    if (open == itemIndex) {
      setOpen(null);
      return;
    }

    setOpen(itemIndex);
  };

  // If initialCount isn't passed, behaves exactly like before (shows everything).
  const hasLimit = typeof initialCount === "number" && initialCount > 0;
  const visibleItems =
    hasLimit && !showAll ? items.slice(0, initialCount) : items;
  const showLoadMoreBtn = hasLimit && !showAll && items.length > initialCount!;

  return (
    <div className={` ${bgcolor ? `bg-[${bgcolor}]` : "bg-white"}`}>
      <div className="container mx-auto bg-inherit py-4">
        {/* Keep bg-inherit: without a painted background the last border is the edge of the
            sliding layer, and the browser leaves faint copies of it below the list. */}
        <motion.div
          className="bg-inherit"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }} // Trigger animation once when 50% visible
          variants={{
            hidden: { y: 50 }, // Start below and invisible
            visible: {
              y: 0,
              transition: { duration: 1, ease: "easeOut" },
            }, // Slide up and fade in
          }}
        >
          <div
            className={`grid grid-cols-1 py-8 md:py-[50px] ${py === "90" ? "lg:py-[90px]" : "lg:py-[120px]"} xl:grid-cols-8  ${page == "service" ? "gap-10" : ""}`}
          >
            <div className="col-span-2  mb-5 xl:mb-0">
              <h2 className={`text-60 ${page == "service" ? "leading-[1.083333333333333] tracking-[-0.025em]" : ""} text-[length:var(--text-60)]`}
              >
                {!title && "FAQ"}
                {title}
              </h2>
              {subp && (
                <p className="fnt-lexend text-19 mt-6 max-w-[74ch] text-gray1 lg:mt-[40px]">
                  {subp}
                </p>
              )}
            </div>

            <div
              className={` ${fullSpace ? "col-span-6" : "col-span-5"} w-full overflow-hidden`}
            >
              <motion.div
                layout
                variants={containerVariants}
                initial="hidden"
                animate="visible"
              >
                <AnimatePresence mode="popLayout">
                  {items.map((item, index) => {
                    const isInitiallyHidden =
                      hasLimit && !showAll && index >= initialCount;
                    return (
                      <motion.div
                        key={item.title} // ⚠️ Important: never use index
                        layout
                        variants={itemVariants}
                        initial={false}
                        // animate="visible"
                        exit={{ opacity: 0, y: -10 }}
                        animate={{
                          opacity: isInitiallyHidden ? 0 : 1,
                          height: isInitiallyHidden ? 0 : "auto",
                        }}
                        transition={{
                          duration: 0.4,
                          ease: "easeInOut",
                        }}
                        className={`duration-400 flex w-full items-center justify-between gap-6 overflow-hidden
                          border-b transition-all ease-in-out
                          ${
                            isInitiallyHidden
                              ? "border-transparent p-0 opacity-0"
                              : "py-6 opacity-100 lg:pb-[50px] lg:pt-[50px]"
                          }
                        `}
                      >
                        <div
                          className="flex min-w-0 cursor-pointer flex-col"
                          onClick={() => toggle(index)}
                        >
                          <h3
                            className={` ${open === index ? "text-30 cursor-pointer text-black" : "text-30 text-gray1"}`}
                          >
                            {index + 1}. <RichText text={item.title} />
                          </h3>
                          <Collapse isOpened={open === index}>
                            <div className="collapse-item pt-3 lg:pt-[22px]">
                              <p
                                className={`${page == "service" ? "text-[length:var(--text-18-sm)]" : "text-19"} fnt-lexend text-gray1`}
                                dangerouslySetInnerHTML={{ __html: item.description }}
                              >
                                {/* {item.description} */}
                              </p>
                            </div>
                          </Collapse>
                        </div>
                        <button
                          type="button"
                          className="grid w-[35px] shrink-0 place-items-center focus-visible:outline-offset-[-2px] lg:w-[45px]"
                          aria-label={plainText(item.title)}
                          aria-expanded={open === index}
                          disabled={isInitiallyHidden}
                          onClick={() => toggle(index)}
                        >
                          <Image
                            src={open === index ? arrowactive : arrowdown}
                            alt=""
                            width={25}
                            height={25}
                            className={open === index ? "size-[35px] lg:size-[45px]" : "size-[25px]"}
                          />
                        </button>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </motion.div>

              {showLoadMoreBtn && (
                <button
                  onClick={() => setShowAll(true)}
                  className="z-2 z-1 group relative mt-3 flex w-fit items-center gap-3 border border-l-0 border-r-0 border-t-0 border-transparent p-0 pb-3
                          before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:bg-black before:transition-all before:duration-300 before:ease-in-out after:absolute
                          after:bottom-0 after:right-0 after:h-[1px] after:w-full after:bg-orange-500 after:transition-all after:duration-300 after:ease-in-out hover:border-b-white hover:after:w-0 lg:mt-[30px]"
                >
                  <div className="relative">
                    <p
                      className={`text-sm font-medium uppercase duration-200 ease-in-out group-hover:text-primary md:text-[16px] font-lexend`}
                    >
                      LOAD MORE
                    </p>
                  </div>
                  <svg
                    width="10"
                    height="10"
                    viewBox="0 0 20 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="rotate-0 duration-300 ease-in-out group-hover:rotate-45 group-hover:scale-125"
                  >
                    <g clipPath="url(#clip0_65_58)">
                      <path
                        d="M18.7892 1.2749L0.699219 19.0149"
                        stroke="#E53F30"
                        strokeWidth="3"
                        strokeMiterlimit="10"
                        className="group-hover:stroke-black"
                      />
                      <path
                        d="M0.699219 1.2749H18.7892V18.6649"
                        stroke="#E53F30"
                        strokeWidth="3"
                        strokeMiterlimit="10"
                        className="group-hover:stroke-black"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_65_58">
                        <rect
                          width="19.79"
                          height="19.45"
                          fill="white"
                          transform="translate(0 0.274902)"
                        />
                      </clipPath>
                    </defs>
                  </svg>
                </button>
              )}

              {/* <button 
             onClick={() => setShowAll(!showAll)}
              className="z-2 z-1 group relative  flex w-fit items-center gap-3 border border-l-0 border-r-0 border-t-0 border-transparent p-0 pb-3
                          before:absolute before:bottom-0 before:left-0 before:h-[1px] before:w-full before:bg-black before:transition-all before:duration-300 before:ease-in-out after:absolute
                          after:bottom-0 after:right-0 after:h-[1px] after:w-full after:bg-orange-500 after:transition-all after:duration-300 after:ease-in-out hover:border-b-white hover:after:w-0 lg:mt-[30px] mt-3"
            >
              <div className="relative">
                <p
                  className={`duration-200 text-sm font-medium uppercase ease-in-out group-hover:text-primary md:text-[16px] ${lexend.className}`}
                >
                   {showAll ? "SEE LESS" : "SEE ALL"}
                </p>
              </div>
              <svg
                width="10"
                height="10"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg" 
                className={`duration-300 ease-in-out ${
    showAll ? "rotate-180 scale-110" : "rotate-0"
  } group-hover:scale-125`}
              >
                <g clipPath="url(#clip0_65_58)">
                  <path
                    d="M18.7892 1.2749L0.699219 19.0149"
                    stroke="#E53F30"
                    strokeWidth="3"
                    strokeMiterlimit="10"
                    className="group-hover:stroke-black"
                  />
                  <path
                    d="M0.699219 1.2749H18.7892V18.6649"
                    stroke="#E53F30"
                    strokeWidth="3"
                    strokeMiterlimit="10"
                    className="group-hover:stroke-black"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_65_58">
                    <rect
                      width="19.79"
                      height="19.45"
                      fill="white"
                      transform="translate(0 0.274902)"
                    />
                  </clipPath>
                </defs>
              </svg>
            </button> */}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQ;
