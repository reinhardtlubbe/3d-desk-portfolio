import { useEffect } from 'react'

/** Shows a pointer cursor while a clickable 3D object is hovered. */
export function useHoverCursor(active: boolean) {
  useEffect(() => {
    if (!active) return
    document.body.style.cursor = 'pointer'
    return () => {
      document.body.style.cursor = ''
    }
  }, [active])
}
