import { useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { LAMP, SHELF_TOP_Y } from '../layout'
import { NIGHT, WARM, lerp, moodBlend } from '../moods'
import { makeGlowTexture } from '../textures/canvasTextures'
import { useHoverCursor } from '../useHoverCursor'

const BASE = { radius: 0.036, height: 0.03 }
const GLASS = { radius: 0.033, height: 0.13 }
const CORE = { radius: 0.007, height: 0.06 }
/** Warm filament colour; multiplied by the mood's lampCore brightness (>1 blooms). */
const CORE_COLOR = new THREE.Color('#ff9a4a')
const HALO_SIZE = 0.16
/** Extra brightness while hovered, so it reads as clickable. */
const HOVER_BOOST = 1.35
const DRAG_TOLERANCE = 5

interface LampProps {
  interactive: boolean
  onToggle: () => void
}

/** Cylindrical glass mood lamp on the shelf. Clicking it toggles the room's lighting mood. */
export default function Lamp({ interactive, onToggle }: LampProps) {
  const [hovered, setHovered] = useState(false)
  const highlight = hovered && interactive
  useHoverCursor(highlight)

  const haloTexture = useMemo(makeGlowTexture, [])
  const core = useRef<THREE.MeshBasicMaterial>(null)
  const halo = useRef<THREE.SpriteMaterial>(null)

  useFrame(() => {
    const k = lerp(NIGHT.lampCore, WARM.lampCore, moodBlend.t) * (highlight ? HOVER_BOOST : 1)
    core.current?.color.copy(CORE_COLOR).multiplyScalar(k)
    if (halo.current) halo.current.opacity = Math.min(0.25 + 0.12 * k, 0.85)
  })

  const click = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (!interactive || e.delta > DRAG_TOLERANCE) return
    onToggle()
  }

  return (
    <group
      position={[LAMP.x, SHELF_TOP_Y, LAMP.z]}
      onClick={click}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Brushed aluminium base */}
      <mesh position={[0, BASE.height / 2, 0]}>
        <cylinderGeometry args={[BASE.radius, BASE.radius, BASE.height, 32]} />
        <meshStandardMaterial color="#b8bbc4" metalness={0.85} roughness={0.35} />
      </mesh>
      {/* Frosted glass sleeve (drawn after the core so the core shows through) */}
      <mesh position={[0, BASE.height + GLASS.height / 2, 0]} renderOrder={2}>
        <cylinderGeometry args={[GLASS.radius, GLASS.radius, GLASS.height, 32, 1, true]} />
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.16}
          roughness={0.15}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>
      {/* Glowing core */}
      <mesh position={[0, BASE.height + CORE.height / 2 + 0.01, 0]}>
        <cylinderGeometry args={[CORE.radius, CORE.radius, CORE.height, 16]} />
        <meshBasicMaterial ref={core} toneMapped={false} />
      </mesh>
      {/* Soft halo so the glass looks lit from inside */}
      <sprite position={[0, BASE.height + 0.05, 0.005]} scale={[HALO_SIZE, HALO_SIZE, 1]} renderOrder={3}>
        <spriteMaterial
          ref={halo}
          map={haloTexture}
          color="#ff8a3d"
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </sprite>
    </group>
  )
}
