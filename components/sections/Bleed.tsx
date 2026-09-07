"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Parallax from "@/components/motion/Parallax";
import { EASE, VIEWPORT } from "@/lib/motion";

type Plate = { src: string; alt: string };

type Props = {
  plates: [Plate, Plate];
  caption?: string;
};

/**
 * Full-bleed diptych, unmasking upward as it enters the viewport.
 *
 * Two plates rather than one stretched photograph on purpose: every source
 * image here is 1024px wide, so a single edge-to-edge band is a ~1.9x upscale
 * on a wide display and goes visibly soft. Split in half, each plate renders
 * at or below its native width and stays sharp.
 */
export default function Bleed({ plates, caption }: Props) {
  return (
    <figure className="relative">
      <motion.div
        initial={{ clipPath: "inset(12% 0 12% 0)" }}
        whileInView={{ clipPath: "inset(0% 0 0% 0)" }}
        viewport={VIEWPORT}
        transition={{ duration: 1.2, ease: EASE }}
        className="grid gap-px bg-rule md:grid-cols-2"
      >
        {plates.map((plate) => (
          <div
            key={plate.src}
            className="frame h-[42vh] min-h-[260px] md:h-[64vh] md:min-h-[420px]"
          >
            <Parallax distance={60} className="absolute inset-0">
              <Image
                src={plate.src}
                alt={plate.alt}
                fill
                quality={90}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </Parallax>
          </div>
        ))}
      </motion.div>

      {caption && (
        <figcaption className="shell">
          <span className="t-caption block py-4 text-fg-muted">{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
