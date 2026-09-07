"use client";

import MaskText from "@/components/motion/MaskText";
import Reveal from "@/components/motion/Reveal";
import { CONTACT } from "@/lib/content";

export default function Contact() {
  return (
    <section className="section bg-canvas">
      <div className="shell">
        <div className="grid gap-14 border-t border-rule pt-14 md:grid-cols-12 md:gap-x-10 md:pt-20">
          <div className="md:col-span-7">
            <Reveal>
              <span className="eyebrow-ar text-brass">هل لديك فكرة؟</span>
            </Reveal>
            <MaskText
              as="h2"
              text="لنمنحها دارًا."
              delay={0.1}
              className="t-h1 mt-5 text-fg"
            />
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <Reveal delay={0.2}>
              <dl className="space-y-6">
                <div>
                  <dt className="eyebrow-ar text-fg-faint">البريد</dt>
                  <dd className="mt-2">
                    <a
                      href={`mailto:${CONTACT.email}`}
                      className="link-wipe t-lead text-fg"
                      dir="ltr"
                    >
                      {CONTACT.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow-ar text-fg-faint">الهاتف</dt>
                  <dd className="mt-2">
                    <a
                      href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                      className="link-wipe t-lead text-fg"
                      dir="ltr"
                    >
                      {CONTACT.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="eyebrow-ar text-fg-faint">المقر</dt>
                  <dd className="t-body mt-2 text-fg">{CONTACT.location}</dd>
                </div>
              </dl>

              <a href={`mailto:${CONTACT.email}`} className="btn btn-solid mt-10">
                ابدأ محادثة
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                  <path d="M13 7H1M7 1 1 7l6 6" stroke="currentColor" strokeWidth="1.25" />
                </svg>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
