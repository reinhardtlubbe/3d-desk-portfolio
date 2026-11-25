/** True if the visitor asked the OS for reduced motion. Read once at load. */
export const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
