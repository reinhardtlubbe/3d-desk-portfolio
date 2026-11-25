import { useState } from 'react'

/**
 * Small screens and touch-first devices get the 2D desktop instead of the 3D scene.
 * Narrow widths make the scene unreadable, and orbit/zoom gestures assume a mouse.
 * Evaluated once on load so the app never swaps experiences mid-visit.
 */
export const MOBILE_QUERY = '(max-width: 767px), (hover: none) and (pointer: coarse)'

export function useIsMobile(): boolean {
  const [mobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches)
  return mobile
}
