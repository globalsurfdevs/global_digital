"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  color: string;
  fraction: number | null;
  delay: number;
};

export default function TrafficBar({ color, fraction, delay }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.span
      aria-hidden="true"
      className={`h-3.5 shrink-0 origin-left rounded-full ${color}`}
      style={{
        width: fraction === null ? 1 : `calc((100% - 4.5em) * ${fraction})`,
      }}
      variants={{
        hidden: { scaleX: 0 },
        show: {
          scaleX: 1,
          transition: reduced
            ? { duration: 0 }
            : { duration: 0.7, delay, ease: "easeOut" },
        },
      }}
    />
  );
}
