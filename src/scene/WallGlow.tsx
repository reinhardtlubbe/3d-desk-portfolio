import { useMemo } from 'react'
import * as THREE from 'three'
import { WALL_Z } from './layout'
import { makeGlowTexture } from './textures/canvasTextures'

/**
 * Additive glow sprites laid flat on the wall to fake bias lighting (LED strips behind
 * the monitors). Much cheaper than extra real-time lights and fully art-directable.
 * x/y = centre on the wall, w/h = size in metres, opacity = strength.
 */
export const GLOWS = [
  { x: 0.05, y: 0.55, w: 2.8, h: 1.9, color: '#4a3dff', opacity: 0.9 },
  { x: -0.15, y: 0.6, w: 1.4, h: 1.0, color: '#8f7bff', opacity: 0.55 },
  { x: -1.0, y: 0.25, w: 1.6, h: 1.3, color: '#b23cff', opacity: 0.5 },
  { x: -0.85, y: 0.05, w: 0.9, h: 0.8, color: '#ff7a2e', opacity: 0.55 },
]

export default function WallGlow() {
  const texture = useMemo(makeGlowTexture, [])
  return (
    <group position={[0, 0, WALL_Z + 0.002]}>
      {GLOWS.map((g, i) => (
        <mesh key={i} position={[g.x, g.y, i * 0.0005]} renderOrder={1}>
          <planeGeometry args={[g.w, g.h]} />
          <meshBasicMaterial
            map={texture}
            color={g.color}
            transparent
            opacity={g.opacity}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}
