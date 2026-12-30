"use client";

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  color: string;
  fraction: number | null;
  delay: number;
  /** Length of the longest value label, so every bar leaves room for it. */
  labelLength: number;
};

export default function TrafficBar({ color, fraction, delay, labelLength }: Props) {
  const reduced = useReducedMotion();

  return (
    <motion.span
      aria-hidden="true"
      className={`h-3.5 shrink-0 origin-left rounded-full ${color}`}
      style={{
        width: fraction === null ? 1 : `max(4px, calc((100% - 14.36px - ${labelLength * 0.72}em) * ${fraction}))`,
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
