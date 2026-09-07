import type { Transition, Variants } from "framer-motion";

/** The single easing curve the whole site moves on. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const DUR = {

  base: 0.7,
  slow: 1.1,
} as const;

export const transition = (
  duration: number = DUR.base,
  delay = 0
): Transition => ({ duration, delay, ease: EASE });

/** Viewport trigger shared by every scroll-revealed block. */
export const VIEWPORT = { once: true, amount: 0.25, margin: "0px 0px -8% 0px" };

/** Hairline rule drawing itself from the reading edge (RTL: right). */
export const drawRule: Variants = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: transition(DUR.slow) },
};
