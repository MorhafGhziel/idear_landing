"use client";

import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/ui/Logo";
import { CONTACT, SECTIONS } from "@/lib/content";
import { EASE } from "@/lib/motion";

const NAV_HEIGHT = 72;

export default function Nav() {
  const [past, setPast] = useState(false);
  const [onInk, setOnInk] = useState(true);
  const [active, setActive] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  /* Solid bar once the page has moved at all. */
  useEffect(() => {
    const onScroll = () => setPast(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* The bar inverts while it overlaps the dark hero. */
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setOnInk(entry.isIntersecting),
      { rootMargin: `-${NAV_HEIGHT}px 0px 0px 0px`, threshold: 0 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  /* Whichever section crosses the middle of the viewport is the active one. */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Lock the page behind the mobile sheet. The early return matters: without
     it this effect clears the lock Curtain sets on mount, since sibling
     effects flush in tree order and Curtain comes first. */
  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  /* The sheet is a modal: Escape dismisses it, focus stays inside it, and it
     goes back to the toggle on close. */
  useEffect(() => {
    if (!menuOpen) return;
    const sheet = sheetRef.current;
    const toggle = toggleRef.current;
    sheet?.querySelector<HTMLElement>("button, a")?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !sheet) return;

      const focusable = [
        ...(toggle ? [toggle] : []),
        ...sheet.querySelectorAll<HTMLElement>("button, a[href]"),
      ];
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const onEdge = event.shiftKey ? document.activeElement === first : document.activeElement === last;
      if (onEdge) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      toggle?.focus();
    };
  }, [menuOpen]);

  const goTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV_HEIGHT + 1;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const inverted = onInk && !menuOpen;

  return (
    <>
      <motion.header
        initial={{ y: -NAV_HEIGHT }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.9 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className="transition-[background-color,border-color,backdrop-filter] duration-500"
          style={{
            height: NAV_HEIGHT,
            backgroundColor: menuOpen
              ? "transparent"
              : past && !inverted
                ? "color-mix(in srgb, var(--canvas) 88%, transparent)"
                : "transparent",
            backdropFilter: past && !inverted && !menuOpen ? "blur(14px)" : "none",
            borderBottom: `1px solid ${
              past && !inverted && !menuOpen ? "var(--rule)" : "transparent"
            }`,
          }}
        >
          <div className="shell flex h-full items-center justify-between">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="transition-colors duration-500"
              style={{ color: inverted ? "var(--on-ink)" : "var(--fg)" }}
              aria-label="إيدار — العودة إلى الأعلى"
            >
              <Logo size={22} />
            </button>

            <nav className="hidden items-center gap-1 md:flex">
              {SECTIONS.map(({ id, label }) => {
                const isActive = active === id;
                return (
                  <button
                    key={id}
                    onClick={() => goTo(id)}
                    className="group relative px-4 py-2 text-[0.9375rem] font-medium transition-colors duration-300"
                    style={{
                      color: isActive
                        ? inverted
                          ? "var(--on-ink)"
                          : "var(--fg)"
                        : inverted
                          ? "var(--on-ink-muted)"
                          : "var(--fg-muted)",
                    }}
                  >
                    {label}
                    <span
                      className="absolute inset-x-4 bottom-1 h-px origin-right scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"
                      style={{ background: "currentColor" }}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        transition={{ duration: 0.45, ease: EASE }}
                        className="absolute inset-x-4 bottom-1 h-px"
                        style={{
                          background: inverted ? "var(--brass-on-ink)" : "var(--brass)",
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="hidden md:block">
              <a
                href={`mailto:${CONTACT.email}`}
                className={`btn px-5 py-2.5 text-[0.875rem] ${inverted ? "btn-on-ink" : "btn-ghost"}`}
              >
                تواصل معنا
              </a>
            </div>

            <button
              ref={toggleRef}
              onClick={() => setMenuOpen((v) => !v)}
              className="relative z-50 -me-2 flex h-11 w-11 items-center justify-center md:hidden"
              aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={menuOpen}
            >
              <span className="relative block h-3 w-6">
                <motion.span
                  animate={{
                    rotate: menuOpen ? 45 : 0,
                    y: menuOpen ? 5.5 : 0,
                  }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="absolute inset-x-0 top-0 h-px"
                  style={{
                    background: menuOpen || !inverted ? "var(--fg)" : "var(--on-ink)",
                  }}
                />
                <motion.span
                  animate={{
                    rotate: menuOpen ? -45 : 0,
                    y: menuOpen ? -5.5 : 0,
                  }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="absolute inset-x-0 bottom-0 h-px"
                  style={{
                    background: menuOpen || !inverted ? "var(--fg)" : "var(--on-ink)",
                  }}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Reading progress, sitting on the nav's own hairline */}
        <motion.div
          style={{
            scaleX: progress,
            transformOrigin: "right",
            background: inverted ? "var(--brass-on-ink)" : "var(--brass)",
          }}
          className="h-px w-full"
        />
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="قائمة الأقسام"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
            className="fixed inset-0 z-40 bg-canvas md:hidden"
          >
            <div className="shell flex h-full flex-col justify-between pb-12 pt-28">
              <nav>
                {SECTIONS.map(({ id, index, label }, i) => (
                  <motion.button
                    key={id}
                    onClick={() => goTo(id)}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.12 + i * 0.06 }}
                    className="flex w-full items-baseline gap-5 border-b border-rule py-5 text-right"
                  >
                    <span className="t-index text-brass" dir="ltr">
                      {index}
                    </span>
                    <span className="t-h3">{label}</span>
                  </motion.button>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.45 }}
                className="space-y-1 text-fg-muted"
              >
                {/* `dir` sits on the inner span so the block stays right-aligned */}
                <a href={`mailto:${CONTACT.email}`} className="link-wipe block">
                  <span dir="ltr">{CONTACT.email}</span>
                </a>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                  className="link-wipe block"
                >
                  <span dir="ltr">{CONTACT.phone}</span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
