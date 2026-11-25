import { prefersReducedMotion } from '../hooks/reducedMotion'

/**
 * Camera transition timing. Kept free of three.js imports so non-3D code (e.g. the wheel
 * gesture hook in the main bundle) can use it without pulling the 3D chunk in eagerly.
 */
export const TWEEN_DURATION = prefersReducedMotion ? 0.35 : 1.4
export const TWEEN_EASE = 'power3.inOut'
