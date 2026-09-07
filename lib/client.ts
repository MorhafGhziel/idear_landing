"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

/**
 * False during SSR and through hydration, true afterwards.
 *
 * `useSyncExternalStore` reads the server snapshot while hydrating and only
 * then swaps to the client one, so gating markup on this can never produce a
 * mismatch — unlike a `useState` + `useEffect` mounted flag.
 */
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

const REDUCE_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(REDUCE_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * The OS reduced-motion preference, safe to branch markup on.
 *
 * framer-motion's own `useReducedMotion` resolves synchronously on the client
 * but is null on the server, so rendering different attributes from it breaks
 * hydration. This reports `false` until hydration finishes, then the real value.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(REDUCE_MOTION).matches,
    () => false
  );
}
