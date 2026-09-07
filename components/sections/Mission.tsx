"use client";

import { motion } from "framer-motion";
import MaskText from "@/components/motion/MaskText";
import GridLines from "@/components/ui/GridLines";
import SectionLabel from "@/components/ui/SectionLabel";
import { MISSION_FACETS } from "@/lib/content";
import { EASE, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export default function Mission() {
  return (
    <section id="mission" className="section relative overflow-hidden bg-ink text-on-ink">
      <GridLines onInk />

      <div className="shell relative">
        <SectionLabel index="02" label="رسالتنا" onInk />

        <div className="mt-16 md:mt-24 md:w-10/12">
          <MaskText
            as="h2"
            text="نسعى لتحويل كل فكرة إلى فضاء حي يلهم الانتماء."
            className="t-h1 text-on-ink"
          />
        </div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className="t-lead mt-10 max-w-[52ch] text-on-ink-muted"
        >
          نجمع بين <span className="text-on-ink">الهوية السعودية الأصيلة</span> و
          <span className="text-on-ink"> الابتكار المستدام</span> لخلق تجارب معمارية
          استثنائية.
        </motion.p>

        {/* Three facets, divided by hairlines rather than boxed into cards */}
        <div className="mt-20 border-t border-rule-ink md:mt-28 md:grid md:grid-cols-3">
          {MISSION_FACETS.map((facet, i) => (
            <motion.div
              key={facet.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.7, ease: EASE, delay: i * 0.1 }}
              className={cn(
                "group border-rule-ink py-9 md:py-12",
                i < MISSION_FACETS.length - 1 && "border-b md:border-b-0 md:pe-9",
                i > 0 && "md:border-s md:ps-9"
              )}
            >
              <span
                className="t-index block text-brass-on-ink transition-transform duration-500 ease-out group-hover:-translate-y-1"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="t-h3 mt-5 text-on-ink">{facet.title}</h3>
              <p className="t-body mt-3 max-w-[32ch] text-on-ink-muted">{facet.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
