"use client";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <>
      <div className="container mx-auto py-4">
        <motion.div
          initial="hidden"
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
              <h1 className="title-70">Case Studies</h1>
            </div>
            <div className="flex h-full w-full items-center pb-0 ">
              <p className="text-25 text-gray1 max-w-[70ch]">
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
