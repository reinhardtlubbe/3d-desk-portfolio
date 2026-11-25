import { useEffect, useLayoutEffect, useRef } from 'react'
import { TWEEN_DURATION } from '../scene/CameraRig'
import type { View } from '../scene/view'

/** Accumulated wheel deltaY needed before a scroll counts as a zoom gesture (filters tiny nudges). */
export const WHEEL_THRESHOLD = 25
/** Extra quiet time after a camera transition before wheel input counts (swallows trackpad momentum). */
export const WHEEL_COOLDOWN_MS = 500
/**
 * Elements with this attribute (e.g. a window's scrollable body) keep normal scrolling
 * while seated, instead of the wheel standing the visitor back up.
 */
export const SCROLL_REGION_ATTR = 'data-scroll-region'

interface ZoomGestureOptions {
  enabled: boolean
  view: View
  onRequestView: (view: View) => void
}

/**
 * Window-level wheel / trackpad-pinch gesture:
 * - in the room, scrolling or pinching in sits the visitor at the screen;
 * - when seated, scrolling out (outside any scroll region) returns to the room.
 * Listening on window means it works over the canvas and over the HTML screen alike.
 */
export function useZoomGesture({ enabled, view, onRequestView }: ZoomGestureOptions) {
  const live = useRef({ enabled, view, onRequestView })
  useLayoutEffect(() => {
    live.current = { enabled, view, onRequestView }
  })

  // Time of the last view change; wheel input is ignored until the tween has finished.
  const lastChange = useRef(0)
  useEffect(() => {
    lastChange.current = performance.now()
  }, [view])

  useEffect(() => {
    let accumulated = 0
    let resetTimer = 0

    const onWheel = (e: WheelEvent) => {
      const { enabled, view, onRequestView } = live.current
      if (!enabled) return
      if (e.ctrlKey) e.preventDefault() // trackpad pinch: stop the browser zooming the page

      const target = e.target as Element | null
      if (view === 'screen' && target?.closest?.(`[${SCROLL_REGION_ATTR}]`)) return
      if (performance.now() - lastChange.current < TWEEN_DURATION * 1000 + WHEEL_COOLDOWN_MS) return

      accumulated += e.deltaY
      window.clearTimeout(resetTimer)
      resetTimer = window.setTimeout(() => (accumulated = 0), 200)

      if (view === 'room' && accumulated < -WHEEL_THRESHOLD) {
        accumulated = 0
        onRequestView('screen')
      } else if (view === 'screen' && accumulated > WHEEL_THRESHOLD) {
        accumulated = 0
        onRequestView('room')
      }
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.clearTimeout(resetTimer)
    }
  }, [])
}
