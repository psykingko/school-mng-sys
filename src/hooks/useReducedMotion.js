import { useState, useEffect } from "react";

/**
 * Returns true when the user's OS has `prefers-reduced-motion: reduce` enabled.
 * Reactively updates if the preference changes while the page is open.
 *
 * Requirements: 11.6
 */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return reduced;
}
