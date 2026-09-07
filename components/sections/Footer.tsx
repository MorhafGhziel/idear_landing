"use client";

import { motion } from "framer-motion";
import Logo from "@/components/ui/Logo";
import { BUILDER, CONTACT, SECTIONS, SITE } from "@/lib/content";
import { EASE, VIEWPORT } from "@/lib/motion";

export default function Footer() {
  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 71, behavior: "smooth" });
  };

  return (
    <footer className="relative overflow-hidden bg-ink text-on-ink">
      <div className="shell pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-12 md:gap-x-10">
          <div className="md:col-span-5">
            <Logo size={24} />
            <p className="t-body mt-6 max-w-[34ch] text-on-ink-muted">
              {SITE.promise}، جامعين بين الهوية السعودية والابتكار المستدام.
            </p>
          </div>

          <nav className="md:col-span-3 md:col-start-7">
            <h2 className="eyebrow-ar text-on-ink-faint">الأقسام</h2>
            <ul className="mt-5 space-y-2.5">
              {SECTIONS.map(({ id, label }) => (
                <li key={id}>
                  <button
                    onClick={() => goTo(id)}
                    className="link-wipe text-on-ink-muted transition-colors duration-300 hover:text-on-ink"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3 md:col-start-10">
            <h2 className="eyebrow-ar text-on-ink-faint">تواصل</h2>
            <ul className="mt-5 space-y-2.5 text-on-ink-muted">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="link-wipe transition-colors duration-300 hover:text-on-ink"
                  dir="ltr"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                  className="link-wipe transition-colors duration-300 hover:text-on-ink"
                  dir="ltr"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li>{CONTACT.location}</li>
            </ul>
          </div>
        </div>

      </div>

      {/* The wordmark at building scale, its baseline cropped by the page edge */}
      <div className="mt-16 overflow-hidden md:mt-24" aria-hidden>
        <motion.div
          initial={{ y: "22%" }}
          whileInView={{ y: "0%" }}
          viewport={VIEWPORT}
          transition={{ duration: 1.3, ease: EASE }}
          dir="ltr"
          className="t-numeral text-center text-on-ink"
          style={{
            fontSize: "min(45vw, 34rem)",
            lineHeight: 0.72,
            letterSpacing: "0.01em",
            marginBottom: "-0.16em",
          }}
        >
          {SITE.latinName}
        </motion.div>
      </div>

      <div className="border-t border-rule-ink">
        <div className="shell flex flex-col gap-2 py-6 text-on-ink-faint sm:flex-row sm:items-center sm:justify-between">
          {/* Tracked uppercase Latin, matching the locator at the other end */}
          <span className="t-caption track-wide" dir="ltr">
            BUILT BY{" "}
            <a
              href={BUILDER.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-wipe font-medium text-on-ink-muted transition-colors duration-300 hover:text-on-ink"
            >
              {BUILDER.name}
            </a>
          </span>
          <span className="t-caption track-wide" dir="ltr">
            {SITE.latinName} · RIYADH, SAUDI ARABIA
          </span>
        </div>
      </div>
    </footer>
  );
}
