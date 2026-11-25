import type { View } from '../scene/view'
import './SceneOverlay.css'

interface SceneOverlayProps {
  /** Hidden until the lock screen is dismissed. */
  visible: boolean
  view: View
  onBack: () => void
}

/** HTML controls over the canvas: a guidance hint in the room, a Back control when seated. */
export default function SceneOverlay({ visible, view, onBack }: SceneOverlayProps) {
  const inRoom = visible && view === 'room'
  const seated = visible && view === 'screen'

  return (
    <>
      <p className={`scene-hint${inRoom ? ' is-visible' : ''}`} aria-hidden={!inRoom}>
        <span className="scene-hint__dot" aria-hidden="true" />
        Click the monitor or scroll to zoom in · click the lamp to change the mood
      </p>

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
