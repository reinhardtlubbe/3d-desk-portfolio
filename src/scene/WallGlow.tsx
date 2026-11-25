import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { WALL_Z } from './layout'
import { NIGHT, WARM, lerp, moodBlend } from './moods'
import { makeGlowTexture } from './textures/canvasTextures'

/**
 * Additive glow sprites laid flat on the wall to fake bias lighting (LED strips behind
 * the monitors). Much cheaper than extra real-time lights and fully art-directable.
 * x/y = centre on the wall, w/h = size in metres. Colour and strength come from the mood
 * palettes (moods.ts, `glows`, same order).
 */
export const GLOWS = [
  { x: 0.05, y: 0.55, w: 2.8, h: 1.9 },
  { x: -0.15, y: 0.6, w: 1.4, h: 1.0 },
  { x: -1.0, y: 0.25, w: 1.6, h: 1.3 },
  { x: -0.75, y: 0.1, w: 1.0, h: 0.9 }, // warm spill around the lamp
]

export default function WallGlow() {
  const texture = useMemo(makeGlowTexture, [])
  const materials = useRef<(THREE.MeshBasicMaterial | null)[]>([])
  const colors = useMemo(
    () => GLOWS.map((_, i) => [new THREE.Color(NIGHT.glows[i].color), new THREE.Color(WARM.glows[i].color)]),
    [],
  )

  useFrame(() => {
    const t = moodBlend.t
    materials.current.forEach((m, i) => {
      if (!m) return
      m.color.lerpColors(colors[i][0], colors[i][1], t)
      m.opacity = lerp(NIGHT.glows[i].opacity, WARM.glows[i].opacity, t)
    })
  })

  return (
    <group position={[0, 0, WALL_Z + 0.002]}>
      {GLOWS.map((g, i) => (
        <mesh key={i} position={[g.x, g.y, i * 0.0005]} renderOrder={1}>
          <planeGeometry args={[g.w, g.h]} />
          <meshBasicMaterial
            ref={(m) => {
              materials.current[i] = m
            }}
            map={texture}
            transparent
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  )
}
