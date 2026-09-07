"use client";

import Image from "next/image";
import MaskText from "@/components/motion/MaskText";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Story() {
  return (
    <section id="story" className="section bg-canvas">
      <div className="shell">
        <SectionLabel index="01" label="قصتنا" />

        <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-x-10">
          {/* Statement */}
          <div className="md:col-span-6">
            <MaskText
              as="h2"
              text="كل دار تبدأ بفكرة، وكل فكرة تحتاج مساحة تنبض بالحياة."
              className="t-h2 text-fg"
            />

            <Reveal delay={0.15} className="mt-8 max-w-[46ch]">
              <p className="t-lead text-fg-muted">
                لأننا في{" "}
                <span className="font-semibold text-fg">إيدار</span> كوّنا منظومة
                لا تبني جدارًا فحسب، بل تصنع بيئات تُلهم وتمنح شعور الانتماء
                للدار.
              </p>
            </Reveal>

            {/* Heritage counterpoint — where the idea of the dar comes from */}
            <Reveal delay={0.25} className="mt-14">
              <figure className="max-w-sm">
                <div className="frame frame-zoom aspect-4/3 grayscale">
                  <Image
                    src="/images/Pic1.jpg"
                    alt="مجلس تقليدي داخل بيت شَعر، من الموروث السعودي"
                    width={1024}
                    height={745}
                  />
                </div>
                <figcaption className="mt-3 t-caption text-fg-faint">
                  الدار قبل الجدار — الضيافة كأصل للعمارة
                </figcaption>
              </figure>
            </Reveal>
          </div>

          {/* The dar today */}
          <div className="md:col-span-5 md:col-start-8">
            <Parallax distance={44} className="frame frame-zoom h-full min-h-[420px] md:min-h-[640px]">
              <Image
                src="/images/black1.jpg"
                alt="فناء مركزي تحيط به وحدات سكنية بحجر أبيض ونخيل"
                fill
                sizes="(min-width: 768px) 42vw, 100vw"
                className="object-cover"
              />
            </Parallax>
          </div>
        </div>
      </div>
    </section>
  );
}
