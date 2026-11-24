import { OrbitControls } from '@react-three/drei'

/**
 * Orbit limits. Angles are in radians and measured around ORBIT_TARGET.
 * - Azimuth 0 = straight in front of the desk; ±limit swings left/right. The wall is behind the
 *   desk, so we stay well inside ±90° (the "180° in front" arc) to never see past the wall edges.
 * - Polar 0 = looking straight down from above, π/2 = level with the target. Max stays a little
 *   above level so the camera never dips under the desk top.
 */
export const ORBIT_TARGET: [number, number, number] = [0.08, 0.3, -0.15]
export const CAMERA_START: [number, number, number] = [0.15, 0.68, 1.35]
export const AZIMUTH_LIMIT = (55 * Math.PI) / 180
export const MIN_POLAR = (40 * Math.PI) / 180
export const MAX_POLAR = (86 * Math.PI) / 180
export const MIN_DISTANCE = 0.8
export const MAX_DISTANCE = 2.0

interface CameraControlsProps {
  enabled: boolean
}

export default function CameraControls({ enabled }: CameraControlsProps) {
  return (
    <OrbitControls
      makeDefault
      enabled={enabled}
      target={ORBIT_TARGET}
      enablePan={false}
      enableDamping
      dampingFactor={0.06}
      rotateSpeed={0.5}
      zoomSpeed={0.6}
      minAzimuthAngle={-AZIMUTH_LIMIT}
      maxAzimuthAngle={AZIMUTH_LIMIT}
      minPolarAngle={MIN_POLAR}
      maxPolarAngle={MAX_POLAR}
      minDistance={MIN_DISTANCE}
      maxDistance={MAX_DISTANCE}
    />
  )
}
