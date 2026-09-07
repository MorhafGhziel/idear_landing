"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/client";
import { EASE } from "@/lib/motion";

type Props = {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
};

/** Counts up once, the first time it scrolls into view. */
export default function Counter({ to, suffix = "", duration = 1.8, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = usePrefersReducedMotion();
  const [counted, setCounted] = useState(0);
  const value = reduced ? to : counted;

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setCounted(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      {/* Latin digits and the trailing sign read left-to-right even in RTL. */}
      <span dir="ltr">
        {value}
        {suffix}
      </span>
    </span>
  );
}
