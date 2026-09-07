"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/client";

type Props = {
  children: ReactNode;
  /** Half the total vertical travel, in px. The media is overscanned to match. */
  distance?: number;
  className?: string;
};

/**
 * Drifts media against the scroll as the frame crosses the viewport.
 *
 * The inner layer is overscanned by `distance` on both edges so the travel
 * never exposes a gap. Put `.frame` (or any positioned, clipping box) on the
 * wrapper via `className`.
 */
export default function Parallax({ children, distance = 60, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-distance, distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={
          reduced
            ? { position: "absolute", inset: 0 }
            : { y, position: "absolute", insetInline: 0, top: -distance, bottom: -distance }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
