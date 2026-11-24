import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import { MAIN_MONITOR as M } from '../layout'
import { makeWallpaperTexture } from '../textures/canvasTextures'
import MonitorArm from './MonitorArm'

const BEZEL = 0.008
const PANEL_DEPTH = 0.018
const HOUSING_DEPTH = 0.025
/** >1 pushes the screen above the bloom threshold so it glows slightly. */
const SCREEN_BRIGHTNESS = 1.15

/** Main landscape monitor. Phase 2 swaps the placeholder texture for live HTML. */
export default function MainMonitor() {
  const wallpaper = useMemo(() => makeWallpaperTexture(M.width / M.height), [])
  const backZ = M.z - PANEL_DEPTH / 2 - HOUSING_DEPTH

  return (
    <group>
      <group position={[M.x, M.y, M.z]}>
        <RoundedBox args={[M.width + BEZEL * 2, M.height + BEZEL * 2, PANEL_DEPTH]} radius={0.004} smoothness={3}>
          <meshStandardMaterial color="#09090c" roughness={0.35} metalness={0.4} />
        </RoundedBox>
        {/* Screen surface sits a hair in front of the panel to avoid z-fighting. */}
        <mesh position={[0, 0, PANEL_DEPTH / 2 + 0.0005]}>
          <planeGeometry args={[M.width, M.height]} />
          <meshBasicMaterial
            map={wallpaper}
            color={[SCREEN_BRIGHTNESS, SCREEN_BRIGHTNESS, SCREEN_BRIGHTNESS]}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, 0, -PANEL_DEPTH / 2 - HOUSING_DEPTH / 2]}>
          <boxGeometry args={[M.width * 0.45, M.height * 0.5, HOUSING_DEPTH]} />
          <meshStandardMaterial color="#121217" roughness={0.5} />
        </mesh>
      </group>
      <MonitorArm x={M.x} topY={M.y} monitorBackZ={backZ} />
    </group>
  )
}
