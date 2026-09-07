"use client";

import { motion } from "framer-motion";
import MaskText from "@/components/motion/MaskText";
import Reveal from "@/components/motion/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { VALUES } from "@/lib/content";
import { EASE, VIEWPORT } from "@/lib/motion";

export default function Values() {
  return (
    <section id="values" className="section bg-canvas">
      <div className="shell">
        <SectionLabel index="04" label="قيمنا" />

        <div className="mt-16 md:mt-24 md:grid md:grid-cols-12 md:items-end md:gap-x-10">
          <div className="md:col-span-7">
            <MaskText
              as="h2"
              text="ست قيم توجّه كل قرار تصميمي نتخذه."
              className="t-h2 text-fg"
            />
          </div>
          <Reveal delay={0.15} className="mt-6 md:col-span-4 md:col-start-9 md:mt-0">
            <p className="t-body max-w-[38ch] text-fg-muted">
              القيم التي نؤمن بها وتوجه عملنا في كل تصميم نبدعه.
            </p>
          </Reveal>
        </div>

        {/* Hairline grid: the gap itself draws the rules */}
        <div className="mt-14 grid gap-px bg-rule md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {VALUES.map((value, i) => (
            <motion.article
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.6, ease: EASE, delay: (i % 3) * 0.08 }}
              className="group relative isolate overflow-hidden bg-canvas p-8 md:p-10"
            >
              {/* Ink wipes up on hover — flat fill, no shadow, no glow */}
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-y-100"
              />

              <span
                className="t-index block text-brass transition-colors duration-500 group-hover:text-brass-on-ink"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <h3 className="t-h3 mt-6 text-fg transition-colors duration-500 group-hover:text-on-ink">
                {value.title}
              </h3>

              <p className="t-body mt-3 text-fg-muted transition-colors duration-500 group-hover:text-on-ink-muted">
                {value.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
