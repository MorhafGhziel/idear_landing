"use client";

import { motion } from "framer-motion";
import { drawRule, transition, VIEWPORT } from "@/lib/motion";

type Props = {
  /** Two-digit index, e.g. "01". */
  index: string;
  label: string;
  /** Set on dark sections. */
  onInk?: boolean;
};

/** Numeral, label, and a hairline that draws itself out toward the margin. */
export default function SectionLabel({ index, label, onInk = false }: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      className="flex items-center gap-4"
    >
      <motion.span
        variants={{
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0, transition: transition() },
        }}
        className={`t-index ${onInk ? "text-brass-on-ink" : "text-brass"}`}
        dir="ltr"
      >
        {index}
      </motion.span>

      <motion.span
        variants={{
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0, transition: transition(undefined, 0.06) },
        }}
        className={`eyebrow-ar ${onInk ? "text-on-ink-muted" : "text-fg-muted"}`}
      >
        {label}
      </motion.span>

      <motion.span
        variants={drawRule}
        className={`h-px flex-1 origin-right ${onInk ? "bg-rule-ink" : "bg-rule"}`}
      />
    </motion.div>
  );
}
