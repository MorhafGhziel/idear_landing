"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import MaskText from "@/components/motion/MaskText";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";
import { VISION_POINTS } from "@/lib/content";
import { EASE, VIEWPORT } from "@/lib/motion";

export default function Vision() {
  return (
    <section id="vision" className="section relative overflow-hidden bg-sand">
      <div className="shell">
        <SectionLabel index="03" label="رؤيتنا" />

        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-12 md:gap-x-10">
          {/* Media, with the 2030 horizon set beneath it */}
          <div className="md:order-2 md:col-span-5 md:col-start-8">
            <Parallax
              distance={50}
              className="frame frame-zoom aspect-4/5 md:aspect-3/4"
            >
              <Image
                src="/images/hero.png"
                alt="حي سكني قيد الإنشاء تتخلله مساحات خضراء ومسارات مشاة"
                fill
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover"
              />
            </Parallax>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 1, ease: EASE, delay: 0.25 }}
              className="mt-6 flex items-end justify-between gap-4"
            >
              <span className="eyebrow-ar pb-2 text-fg-muted">
                على خط رؤية المملكة
              </span>
              <span
                aria-hidden
                dir="ltr"
                className="t-numeral text-[clamp(3.5rem,7vw,6rem)] text-transparent"
                style={{ WebkitTextStroke: "1px var(--fg-faint)" }}
              >
                2030
              </span>
            </motion.div>
          </div>

          {/* Statement */}
          <div className="md:order-1 md:col-span-6">
            <MaskText
              as="h2"
              text="أن نكون الخيار الأول في المملكة لتحويل الأفكار إلى واقع معماري ملهم."
              className="t-h2 text-fg"
            />

            <Reveal delay={0.15} className="mt-8">
              <p className="t-lead max-w-[46ch] text-fg-muted">
                نطمح لريادة قطاع التصميم المعماري في المملكة من خلال ابتكار فضاءات
                حية تعكس الهوية السعودية وتلبي تطلعات رؤية 2030.
              </p>
            </Reveal>

            <ul className="mt-12 border-t border-rule">
              {VISION_POINTS.map((point, i) => (
                <motion.li
                  key={point}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.65, ease: EASE, delay: 0.1 + i * 0.1 }}
                  className="group flex items-baseline gap-5 border-b border-rule py-5"
                >
                  <span
                    className="t-index text-brass transition-transform duration-500 ease-out group-hover:-translate-x-1"
                    dir="ltr"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="t-body text-fg">{point}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
