import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'

/** Frames to render before calling the scene ready (shaders compiled, textures uploaded). */
const FRAMES_BEFORE_READY = 3

/** Calls onReady once the scene has actually drawn a few frames. Renders nothing. */
export default function ReadySignal({ onReady }: { onReady: () => void }) {
  const frames = useRef(0)
  const done = useRef(false)
  useFrame(() => {
    if (done.current) return
    if (++frames.current >= FRAMES_BEFORE_READY) {
      done.current = true
      onReady()
    }
  })
  return null
}
