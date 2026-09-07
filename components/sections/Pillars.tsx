"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Counter from "@/components/motion/Counter";
import MaskText from "@/components/motion/MaskText";
import SectionLabel from "@/components/ui/SectionLabel";
import { PILLARS } from "@/lib/content";
import { EASE, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function Pillars() {
  const [active, setActive] = useState(0);
  const rowRefs = useRef<(HTMLElement | null)[]>([]);

  /* The row crossing the middle of the viewport drives the sticky media. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = rowRefs.current.indexOf(entry.target as HTMLElement);
          if (i !== -1) setActive(i);
        });
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: 0 }
    );
    rowRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="pillars" className="section bg-ink text-on-ink">
      <div className="shell">
        <SectionLabel index="05" label="ركائزنا" onInk />

        <div className="mt-16 md:mt-24 md:w-8/12">
          <MaskText
            as="h2"
            text="الأسس التي نبني عليها نجاحنا."
            className="t-h2 text-on-ink"
          />
        </div>

        <div className="mt-14 md:mt-24 md:grid md:grid-cols-12 md:gap-x-10">
          {/* Sticky media — one frame, four states. `row-start-1` keeps it
              beside the rows; auto-placement would otherwise push it below. */}
          <div className="hidden md:col-span-5 md:col-start-8 md:row-start-1 md:block">
            <div className="sticky top-32">
              <div className="frame aspect-3/4">
                {PILLARS.map((pillar, i) => (
                  <motion.div
                    key={pillar.image}
                    aria-hidden
                    animate={{
                      opacity: active === i ? 1 : 0,
                      scale: active === i ? 1 : 1.06,
                    }}
                    transition={{ duration: 0.9, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={pillar.image}
                      alt=""
                      fill
                      sizes="42vw"
                      className="object-cover"
                    />
                  </motion.div>
                ))}
                <div className="pointer-events-none absolute inset-0 border border-rule-ink" />
              </div>

              {/* Which of the four is showing */}
              <div className="mt-5 flex items-center gap-2">
                {PILLARS.map((pillar, i) => (
                  <span
                    key={pillar.index}
                    className={cn(
                      "h-px flex-1 transition-colors duration-500",
                      active === i ? "bg-brass-on-ink" : "bg-rule-ink"
                    )}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* The four pillars */}
          <div className="border-t border-rule-ink md:col-span-6 md:col-start-1 md:row-start-1">
            {PILLARS.map((pillar, i) => (
              <article
                key={pillar.index}
                ref={(el) => {
                  rowRefs.current[i] = el;
                }}
                className={cn(
                  "border-b border-rule-ink py-10 transition-opacity duration-700 md:py-14",
                  active === i ? "opacity-100" : "md:opacity-45"
                )}
              >
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <div className="flex items-baseline gap-4">
                    <span className="t-index text-brass-on-ink" dir="ltr">
                      {pillar.index}
                    </span>
                    <h3 className="t-h3 text-on-ink">{pillar.title}</h3>
                  </div>

                  {/* On small screens the media rides with its pillar */}
                  <div className="frame frame-zoom mt-6 aspect-16/10 md:hidden">
                    <Image
                      src={pillar.image}
                      alt=""
                      width={1024}
                      height={640}
                      sizes="100vw"
                    />
                  </div>

                  <p className="t-body mt-5 max-w-[46ch] text-on-ink-muted">
                    {pillar.desc}
                  </p>

                  <div className="mt-8 flex items-end gap-4">
                    <Counter
                      to={pillar.stat.value}
                      suffix={pillar.stat.suffix}
                      className="t-numeral text-[clamp(2.75rem,5vw,4rem)] text-on-ink"
                    />
                    <span className="eyebrow-ar pb-2 text-on-ink-faint">
                      {pillar.stat.label}
                    </span>
                  </div>
                </motion.div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
