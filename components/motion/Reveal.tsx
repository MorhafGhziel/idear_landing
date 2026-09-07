"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { DUR, EASE, VIEWPORT } from "@/lib/motion";

type Props = {
  children: ReactNode;
  /** Distance in px the block rises from. */
  y?: number;
  delay?: number;
  duration?: number;
  className?: string;
};

/** Fade-and-rise on first entry into the viewport. */
export default function Reveal({
  children,
  y = 28,
  delay = 0,
  duration = DUR.base,
  className,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
