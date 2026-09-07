"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import MaskText from "@/components/motion/MaskText";
import GridLines from "@/components/ui/GridLines";
import { CONTACT, SITE } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/client";
import { EASE } from "@/lib/motion";

const INTRO = 0.95; // the curtain clears at ~0.9s; the hero follows it in

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink"
    >
      {/* Architecture, pushed back behind an ink veil */}
      <motion.div
        style={reduced ? undefined : { scale: imageScale, y: imageY }}
        className="absolute inset-0"
      >
        <Image
          src="/images/black3.jpg"
          alt="فناء سكني مصمم بهوية سعودية معاصرة"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover"
          style={{ filter: "grayscale(0.45) contrast(1.04) brightness(0.78)" }}
        />
        <div className="absolute inset-0 bg-ink/62" />
      </motion.div>

      <GridLines onInk />

      <motion.div
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
        className="shell relative w-full pb-10 pt-32"
      >
        {/* Meta row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: INTRO }}
          className="flex items-center gap-4 pb-6 text-on-ink-muted"
        >
          <span className="eyebrow-ar">للتطوير العقاري</span>
          <span className="h-px flex-1 bg-rule-ink" />
          <span className="eyebrow-ar hidden sm:inline">{CONTACT.location}</span>
        </motion.div>

        {/* The wordmark, at architecture scale */}
        <MaskText
          as="h1"
          text={SITE.tagline}
          delay={INTRO}
          stagger={0.09}
          className="t-display text-on-ink"
        />

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: INTRO + 0.5 }}
          className="mt-10 h-px origin-right bg-rule-ink"
        />

        {/* Promise, action, and the scroll cue */}
        <div className="grid gap-8 pt-8 md:grid-cols-12 md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: INTRO + 0.55 }}
            className="t-lead text-on-ink md:col-span-6 md:max-w-[34ch]"
          >
            {SITE.promise}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: INTRO + 0.68 }}
            className="md:col-span-4 md:col-start-9 md:flex md:justify-end"
          >
            <a href="#story" className="btn btn-on-ink">
              تعرّف علينا
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path
                  d="M7 1v12M1 7l6 6 6-6"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE, delay: INTRO + 0.9 }}
          className="mt-12 flex items-center gap-3 text-on-ink-faint"
        >
          <span className="relative block h-8 w-px overflow-hidden bg-rule-ink">
            <span
              className="absolute inset-x-0 top-0 h-3 bg-brass-on-ink"
              style={{ animation: "scroll-hint 2.4s var(--ease-in-out) infinite" }}
            />
          </span>
          <span className="eyebrow-ar">تصفّح</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
