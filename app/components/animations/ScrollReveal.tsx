"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { moveUp } from "./motionVariants";

type Props = {
  as?: "div" | "article" | "figure" | "li" | "p" | "ul";
  className?: string;
  delay?: number;
  children: ReactNode;
};

export default function ScrollReveal({
  as = "div",
  className,
  delay = 0,
  children,
}: Props) {
  const Element = motion[as];
  const reduced = useReducedMotion();

  return (
    <Element
      data-scroll-reveal=""
      className={className}
      initial={reduced ? false : "hidden"}
      animate={reduced ? "show" : undefined}
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={
        reduced
          ? { show: { opacity: 1, y: 0, transition: { duration: 0 } } }
          : moveUp(delay)
      }
    >
      {children}
    </Element>
  );
}
