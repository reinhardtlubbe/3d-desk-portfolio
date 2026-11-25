import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import type { View } from './scene/view'
import { useZoomGesture } from './hooks/useZoomGesture'
import LockScreen from './ui/LockScreen'
import SceneOverlay from './ui/SceneOverlay'

// three.js and the scene live in their own chunk: the lock screen paints immediately while it loads,
// and the mobile fallback never downloads it.
const loadExperience = () => import('./scene/Experience')
const Experience = lazy(loadExperience)

/** Loading milestones and how far along the progress bar each one is. */
const STAGES = [
  { progress: 0.15, status: 'Loading the 3D engine…' },
  { progress: 0.6, status: 'Building the desk…' },
  { progress: 0.85, status: 'Switching on the lights…' },
  { progress: 1, status: 'Ready' },
] as const

/** Full experience: lock screen → 3D room → seated at the monitor's desktop. */
export default function Scene3DApp() {
  const [stage, setStage] = useState(0)
  const [unlocked, setUnlocked] = useState(false)
  const [view, setView] = useState<View>('room')
  // Stable DOM layer the monitor's HTML screen is portalled into (see MainMonitor).
  const screenLayer = useRef<HTMLDivElement>(null)

  const reach = (s: number) => setStage((prev) => Math.max(prev, s))

  useEffect(() => {
    // Same cached promise React.lazy uses, so this only observes when the chunk arrives.
    loadExperience().then(() => reach(1))
  }, [])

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
      <Suspense fallback={null}>
        <Experience
          interactive={unlocked}
          view={view}
          onRequestView={setView}
          screenLayer={screenLayer}
          onCreated={() => reach(2)}
          onReady={() => reach(3)}
        />
      </Suspense>
      <div ref={screenLayer} className="screen-layer" />
      <SceneOverlay
        visible={unlocked}
        view={view}
        onBack={() => setView('room')}
        onEnter={() => setView('screen')}
      />
      <LockScreen
        onUnlock={() => setUnlocked(true)}
        progress={STAGES[stage].progress}
        status={STAGES[stage].status}
      />
    </>
  )
}
