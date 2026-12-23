"use client";
import { motion, useReducedMotion } from "framer-motion";

const HeroSection = () => {
  const reduced = useReducedMotion();
  return (
    <>
      <div className="container mx-auto py-4">
        <motion.div
          initial={reduced ? false : "hidden"}
          animate={reduced ? { opacity: 1, y: 0, transition: { duration: 0 } } : undefined}
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }} // Trigger animation once when 50% visible
          variants={{
            hidden: { opacity: 0, y: 50 }, // Start below and invisible
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 1, ease: "easeOut" },
            }, // Slide up and fade in
          }}
        >
          <div className="flex flex-col items-center pb-[50px] xl:pb-[100px] pt-[20px] sm:pt-[50px] lg:pt-[130px]">
            <div className="h-full w-full text-font80 lg:col-span-2 lg:text-left mb-5">
              <h1 className="title-70 tracking-[-0.025em]">Case Studies</h1>
            </div>
            <div className="flex h-full w-full items-center pb-0 ">
              <p className="fnt-lexend font-light text-25 leading-[1.4] text-gray1 max-w-[70ch]">
                Real results for real businesses. See how we have helped brands across the UAE and GCC grow through search, paid media and digital development.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default HeroSection;
