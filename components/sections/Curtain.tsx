"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import Logo from "@/components/ui/Logo";
import { useHydrated, usePrefersReducedMotion } from "@/lib/client";
import { EASE } from "@/lib/motion";

const HOLD = 700;

/**
 * A short ink curtain over the first paint, then it lifts.
 *
 * Rendered only after hydration on purpose: an opaque overlay in the static
 * HTML would leave a blank ink page for anyone whose JavaScript never runs.
 */
export default function Curtain() {
  const hydrated = useHydrated();
  const reduced = usePrefersReducedMotion();
  const [dismissed, setDismissed] = useState(false);
  const open = hydrated && !reduced && !dismissed;

  /* Hold the page still underneath, then release it. */
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => setDismissed(true), HOLD);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="curtain"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.05 }}
            className="text-on-ink"
          >
            <Logo size={34} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
