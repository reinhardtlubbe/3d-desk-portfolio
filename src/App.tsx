import { useEffect, useRef, useState } from 'react'
import Experience from './scene/Experience'
import type { View } from './scene/view'
import { useZoomGesture } from './hooks/useZoomGesture'
import LockScreen from './ui/LockScreen'
import SceneOverlay from './ui/SceneOverlay'

export default function App() {
  const [unlocked, setUnlocked] = useState(false)
  const [view, setView] = useState<View>('room')
  // Stable DOM layer the monitor's HTML screen is portalled into (see MainMonitor).
  const screenLayer = useRef<HTMLDivElement>(null)

  useZoomGesture({ enabled: unlocked, view, onRequestView: setView })

  // Escape always stands the visitor back up from the seated screen view.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setView('room')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      {/* The scene renders behind the lock screen so it is warm and visible through the blur. */}
      <Experience interactive={unlocked} view={view} onRequestView={setView} screenLayer={screenLayer} />
      <div ref={screenLayer} className="screen-layer" />
      <SceneOverlay visible={unlocked} view={view} onBack={() => setView('room')} />
      <LockScreen onUnlock={() => setUnlocked(true)} />
    </>
  )
}
