"use client";

import { motion } from "framer-motion";
import { Fragment, type ElementType } from "react";
import { DUR, EASE, VIEWPORT } from "@/lib/motion";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Seconds between each word. */
  stagger?: number;
};

/**
 * Word-by-word rise from behind a mask.
 *
 * Splitting on spaces is safe for Arabic — it never breaks the joins inside a
 * word. Each mask carries a little block padding (cancelled by a matching
 * negative margin) so ascenders and descenders are not clipped at rest.
 */
export default function MaskText({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  stagger = 0.055,
}: Props) {
  const words = text.split(" ").filter(Boolean);

  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden
        className="block"
        initial="hidden"
        whileInView="show"
        viewport={VIEWPORT}
        variants={{
          show: { transition: { staggerChildren: stagger, delayChildren: delay } },
        }}
      >
        {words.map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <span className="inline-block overflow-hidden align-bottom [margin-block:-0.16em_-0.26em] [padding-block:0.16em_0.26em]">
              <motion.span
                className="inline-block"
                variants={{
                  hidden: { y: "130%" },
                  show: { y: "0%", transition: { duration: DUR.slow, ease: EASE } },
                }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}
