import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { LAMP, SHELF_TOP_Y } from './layout'
import { NIGHT, WARM, lerp, moodBlend, type MoodPalette } from './moods'

/**
 * Scene lights. Kept to 4 real-time lights (+ ambient) with no shadows for performance;
 * most of the "glow" comes from WallGlow sprites, emissive screens and bloom.
 * Colours/intensities come from the mood palettes in moods.ts and cross-fade every frame.
 * Positions are world metres (see layout.ts for the coordinate system).
 */
export const BACKLIGHT_POSITION: [number, number, number] = [0.1, 0.62, -0.2]
export const LEFT_FILL_POSITION: [number, number, number] = [-0.95, 0.45, -0.15]
/** Inside the lamp's glass, a little above the shelf. */
export const LAMP_LIGHT_POSITION: [number, number, number] = [LAMP.x, SHELF_TOP_Y + 0.09, LAMP.z + 0.03]
export const TOP_KEY_POSITION: [number, number, number] = [0.4, 2.2, 1.6]

type LightKey = 'ambient' | 'backlight' | 'leftFill' | 'lamp' | 'topKey'
const KEYS: LightKey[] = ['ambient', 'backlight', 'leftFill', 'lamp', 'topKey']

export default function Lighting() {
  const refs = useRef<Partial<Record<LightKey, THREE.Light | null>>>({})
  const colors = useMemo(() => {
    const pick = (p: MoodPalette, k: LightKey) => new THREE.Color(p[k].color)
    return Object.fromEntries(KEYS.map((k) => [k, [pick(NIGHT, k), pick(WARM, k)]])) as Record<
      LightKey,
      [THREE.Color, THREE.Color]
    >
  }, [])

  useFrame(() => {
    const t = moodBlend.t
    for (const k of KEYS) {
      const light = refs.current[k]
      if (!light) continue
      light.color.lerpColors(colors[k][0], colors[k][1], t)
      light.intensity = lerp(NIGHT[k].intensity, WARM[k].intensity, t)
    }
  })

  const bind = (k: LightKey) => (el: THREE.Light | null) => {
    refs.current[k] = el
  }

  return (
    <>
      <ambientLight ref={bind('ambient')} />
      <pointLight ref={bind('backlight')} position={BACKLIGHT_POSITION} />
      <pointLight ref={bind('leftFill')} position={LEFT_FILL_POSITION} />
      <pointLight ref={bind('lamp')} position={LAMP_LIGHT_POSITION} />
      <directionalLight ref={bind('topKey')} position={TOP_KEY_POSITION} />
    </>
  )
}
