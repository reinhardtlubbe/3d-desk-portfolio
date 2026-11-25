import { useEffect, useRef, useState } from 'react'
import { useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'
import * as THREE from 'three'
import gsap from 'gsap'
import { MAIN_MONITOR } from './layout'
import type { View } from './view'
import { TWEEN_DURATION, TWEEN_EASE } from './timing'

/**
 * Orbit limits. Angles are in radians and measured around ORBIT_TARGET.
 * - Azimuth 0 = straight in front of the desk; ±limit swings left/right. The wall is behind the
 *   desk, so we stay well inside ±90° (the "180° in front" arc) to never see past the wall edges.
 * - Polar 0 = looking straight down from above, π/2 = level with the target. Max stays a little
 *   above level so the camera never dips under the desk top.
 * Manual zoom is disabled: any zoom-in gesture sits you at the screen (see hooks/useZoomGesture).
 */
export const ORBIT_TARGET: [number, number, number] = [0.08, 0.3, -0.15]
export const CAMERA_START: [number, number, number] = [0.15, 0.68, 1.35]
export const AZIMUTH_LIMIT = (55 * Math.PI) / 180
export const MIN_POLAR = (40 * Math.PI) / 180
export const MAX_POLAR = (86 * Math.PI) / 180

/** Margin around the screen in the seated view: 1 = screen edges touch the viewport edges. */
export const SCREEN_FILL = 1.06

interface Pose {
  position: THREE.Vector3
  target: THREE.Vector3
}

/**
 * Camera pose that frames the main screen head-on and as large as possible.
 * For a perspective camera, an object of height h fills the view at distance h/2 / tan(fov/2).
 * Width is checked too (horizontal half-FOV tangent = tan(vfov/2) * aspect), and the larger
 * distance wins so the whole screen is always visible whatever the window's shape.
 */
function seatedPose(camera: THREE.PerspectiveCamera): Pose {
  const tanHalfV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
  const fitHeight = MAIN_MONITOR.height / 2 / tanHalfV
  const fitWidth = MAIN_MONITOR.width / 2 / (tanHalfV * camera.aspect)
  const distance = Math.max(fitHeight, fitWidth) * SCREEN_FILL
  return {
    position: new THREE.Vector3(MAIN_MONITOR.x, MAIN_MONITOR.y, MAIN_MONITOR.z + distance),
    target: new THREE.Vector3(MAIN_MONITOR.x, MAIN_MONITOR.y, MAIN_MONITOR.z),
  }
}

interface CameraRigProps {
  /** False while the lock screen is up. */
  enabled: boolean
  view: View
}

/** Limited orbit in the room, plus a GSAP tween to/from the seated screen view. */
export default function CameraRig({ enabled, view }: CameraRigProps) {
  const controls = useRef<OrbitControlsImpl>(null)
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera
  const size = useThree((s) => s.size)
  const [tweening, setTweening] = useState(false)
  /** Mirrors `tweening` synchronously, for effects that run before the state update lands. */
  const tweeningRef = useRef(false)

  const prevView = useRef<View>(view)
  const roomPose = useRef<Pose | null>(null)

  // Tween the camera whenever the view changes.
  useEffect(() => {
    const c = controls.current
    if (!c || prevView.current === view) return
    prevView.current = view

    let to: Pose
    if (view === 'screen') {
      // Remember where the visitor was standing so "back" returns them there.
      roomPose.current = { position: camera.position.clone(), target: c.target.clone() }
      to = seatedPose(camera)
    } else {
      to = roomPose.current ?? {
        position: new THREE.Vector3(...CAMERA_START),
        target: new THREE.Vector3(...ORBIT_TARGET),
      }
    }

    const fromPosition = camera.position.clone()
    const fromTarget = c.target.clone()
    const progress = { t: 0 }
    tweeningRef.current = true
    setTweening(true)
    // OrbitControls is disabled during the tween, so we aim the camera ourselves each frame.
    const tween = gsap.to(progress, {
      t: 1,
      duration: TWEEN_DURATION,
      ease: TWEEN_EASE,
      onUpdate: () => {
        camera.position.lerpVectors(fromPosition, to.position, progress.t)
        c.target.lerpVectors(fromTarget, to.target, progress.t)
        camera.lookAt(c.target)
      },
      onComplete: () => {
        tweeningRef.current = false
        setTweening(false)
      },
    })
    return () => {
      tween.kill()
      tweeningRef.current = false
      setTweening(false)
    }
  }, [view, camera])

  // Keep the screen framed if the window is resized while seated.
  // Runs only on real size changes, and reads view/tween state from refs: reacting to the view
  // change itself would snap the camera to the seated pose for one frame before the tween starts.
  const viewRef = useRef(view)
  viewRef.current = view
  useEffect(() => {
    const c = controls.current
    if (!c || viewRef.current !== 'screen' || tweeningRef.current) return
    const pose = seatedPose(camera)
    camera.position.copy(pose.position)
    c.target.copy(pose.target)
    camera.lookAt(c.target)
  }, [size, camera])

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enabled={enabled && view === 'room' && !tweening}
      target={ORBIT_TARGET}
      enablePan={false}
      enableZoom={false}
      enableDamping
      dampingFactor={0.06}
      rotateSpeed={0.5}
      minAzimuthAngle={-AZIMUTH_LIMIT}
      maxAzimuthAngle={AZIMUTH_LIMIT}
      minPolarAngle={MIN_POLAR}
      maxPolarAngle={MAX_POLAR}
    />
  )
}
