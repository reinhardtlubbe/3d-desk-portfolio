import { useState } from 'react'
import Desktop from './os/Desktop'
import LockScreen from './ui/LockScreen'

/**
 * Mobile / touch fallback: the same lock screen and desktop OS as the 3D monitor, full screen,
 * with no 3D scene (three.js is never downloaded). Windows open full screen.
 */
export default function MobileApp() {
  const [unlocked, setUnlocked] = useState(false)

  return (
    <>
      <div className="mobile-shell">
        <Desktop compact active={unlocked} />
      </div>
      <LockScreen
        onUnlock={() => setUnlocked(true)}
        buttonLabel="Tap to enter"
        note="Simplified version · open on a desktop for the full 3D desk."
      />
    </>
  )
}
