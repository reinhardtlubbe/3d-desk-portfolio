import { useEffect, useMemo, useState, type RefObject } from 'react'
import { Html, RoundedBox } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import { MAIN_MONITOR as M } from '../layout'
import { makeWallpaperTexture } from '../textures/canvasTextures'
import MonitorArm from './MonitorArm'
import Desktop from '../../os/Desktop'

const BEZEL = 0.008
const PANEL_DEPTH = 0.018
const HOUSING_DEPTH = 0.025
/** >1 pushes the screen above the bloom threshold so it glows slightly. */
const SCREEN_BRIGHTNESS = 1.15
/** Screen brightness and bezel rim glow while hovered. */
const HOVER_BRIGHTNESS = 1.45
const HOVER_RIM_COLOR = '#7c6cff'
const HOVER_RIM_INTENSITY = 0.6
/** Pointer movement (px) between press and release above which a click counts as an orbit drag. */
const DRAG_TOLERANCE = 5

/** CSS pixel size of the desktop UI rendered on the screen (same aspect as the screen, 0.62 : 0.36). */
export const SCREEN_PX = { width: 1240, height: 720 }
/**
 * drei <Html transform> draws 1 CSS px as 1/40 of a world unit at scale 1,
 * so this scale maps SCREEN_PX.width exactly onto the physical screen width (metres).
 */
const HTML_SCALE = (40 * M.width) / SCREEN_PX.width

interface MainMonitorProps {
  /** Hover/click only work in the room view after unlocking. */
  interactive: boolean
  /** True when the camera is seated at the screen: the HTML desktop then takes pointer input. */
  seated: boolean
  onActivate: () => void
  /**
   * Stable container for the HTML screen. drei's Html otherwise targets r3f's event container,
   * which only appears after the first render; that target change remounts Html's internal React
   * root mid-render and the deferred unmount blanks the screen.
   */
  htmlLayer: RefObject<HTMLDivElement | null>
}

/** Main landscape monitor: the only clickable object. Phase 2 swaps the texture for live HTML. */
export default function MainMonitor({ interactive, seated, onActivate, htmlLayer }: MainMonitorProps) {
  const wallpaper = useMemo(() => makeWallpaperTexture(M.width / M.height), [])
  const backZ = M.z - PANEL_DEPTH / 2 - HOUSING_DEPTH
  const [hovered, setHovered] = useState(false)
  const highlight = hovered && interactive

  useEffect(() => {
    document.body.style.cursor = highlight ? 'pointer' : ''
    return () => {
      document.body.style.cursor = ''
    }
  }, [highlight])

  const activate = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (!interactive || e.delta > DRAG_TOLERANCE) return
    onActivate()
  }

  const brightness = highlight ? HOVER_BRIGHTNESS : SCREEN_BRIGHTNESS

  return (
    <group>
      <group
        position={[M.x, M.y, M.z]}
        onClick={activate}
        onContextMenu={activate}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHovered(true)
        }}
        onPointerOut={() => setHovered(false)}
      >
        <RoundedBox args={[M.width + BEZEL * 2, M.height + BEZEL * 2, PANEL_DEPTH]} radius={0.004} smoothness={3}>
          <meshStandardMaterial
            color="#09090c"
            roughness={0.35}
            metalness={0.4}
            emissive={HOVER_RIM_COLOR}
            emissiveIntensity={highlight ? HOVER_RIM_INTENSITY : 0}
          />
        </RoundedBox>
        {/* Screen surface sits a hair in front of the panel to avoid z-fighting. */}
        <mesh position={[0, 0, PANEL_DEPTH / 2 + 0.0005]}>
          <planeGeometry args={[M.width, M.height]} />
          <meshBasicMaterial map={wallpaper} color={[brightness, brightness, brightness]} toneMapped={false} />
        </mesh>
        {/*
          Live HTML desktop. In the room view it ignores the pointer so hover/click reach the
          3D monitor underneath; once seated it becomes a normal interactive web page.
        */}
        <Html
          transform
          portal={htmlLayer as RefObject<HTMLElement>}
          position={[0, 0, PANEL_DEPTH / 2 + 0.001]}
          scale={HTML_SCALE}
          zIndexRange={[5, 0]}
          pointerEvents={seated ? 'auto' : 'none'}
        >
          <div style={{ width: SCREEN_PX.width, height: SCREEN_PX.height }} inert={!seated}>
            <Desktop />
          </div>
        </Html>
        <mesh position={[0, 0, -PANEL_DEPTH / 2 - HOUSING_DEPTH / 2]}>
          <boxGeometry args={[M.width * 0.45, M.height * 0.5, HOUSING_DEPTH]} />
          <meshStandardMaterial color="#121217" roughness={0.5} />
        </mesh>
      </group>
      <MonitorArm x={M.x} topY={M.y} monitorBackZ={backZ} />
    </group>
  )
}
