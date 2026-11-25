import { useEffect, useRef } from 'react'
import type { View } from '../scene/view'
import './SceneOverlay.css'

const FOCUS_DELAY_MS = 400

interface SceneOverlayProps {
  /** Hidden until the lock screen is dismissed. */
  visible: boolean
  view: View
  onBack: () => void
  /** Sit down at the monitor (keyboard alternative to clicking it). */
  onEnter: () => void
}

/** HTML controls over the canvas: a guidance hint in the room, a Back control when seated. */
export default function SceneOverlay({ visible, view, onBack, onEnter }: SceneOverlayProps) {
  const inRoom = visible && view === 'room'
  const seated = visible && view === 'screen'
  const enterRef = useRef<HTMLButtonElement>(null)

  // In the room, keyboard focus sits on the "use the computer" control, so Enter sits you down.
  // Delayed so the Enter press that unlocked the lock screen can't also activate this button.
  useEffect(() => {
    if (!inRoom) return
    const t = window.setTimeout(() => enterRef.current?.focus({ preventScroll: true }), FOCUS_DELAY_MS)
    return () => window.clearTimeout(t)
  }, [inRoom])

  return (
    <>
      <p className={`scene-hint${inRoom ? ' is-visible' : ''}`} aria-hidden={!inRoom}>
        <span className="scene-hint__dot" aria-hidden="true" />
        Click the monitor or scroll to zoom in · click the lamp to change the mood
      </p>

      {inRoom && (
        <button ref={enterRef} className="scene-enter sr-only-focusable" onClick={onEnter}>
          Use the computer <kbd>Enter</kbd>
        </button>
      )}

      <button
        className={`scene-back${seated ? ' is-visible' : ''}`}
        onClick={onBack}
        tabIndex={seated ? 0 : -1}
        aria-hidden={!seated}
      >
        <span aria-hidden="true">←</span> Back to room
        <kbd>Esc</kbd>
      </button>
    </>
  )
}
