import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import { TRAY } from '../layout'
import { makeWalnutTexture } from '../textures/canvasTextures'
import Glasses from './Glasses'
import Phone from './Phone'

const SIZE = { w: 0.3, l: 0.21, base: 0.008, rim: 0.016, wall: 0.012 }

/** Walnut valet tray on the desk holding a phone and glasses. */
export default function Tray() {
  const walnut = useMemo(makeWalnutTexture, [])
  const innerY = SIZE.base

  const walls: [number, number, number, number][] = [
    // x, z, width, length (all metres)
    [0, -SIZE.l / 2 + SIZE.wall / 2, SIZE.w, SIZE.wall],
    [0, SIZE.l / 2 - SIZE.wall / 2, SIZE.w, SIZE.wall],
    [-SIZE.w / 2 + SIZE.wall / 2, 0, SIZE.wall, SIZE.l],
    [SIZE.w / 2 - SIZE.wall / 2, 0, SIZE.wall, SIZE.l],
  ]

  return (
    <group position={[TRAY.x, 0, TRAY.z]} rotation-y={TRAY.rotationY}>
      <RoundedBox args={[SIZE.w, SIZE.base, SIZE.l]} radius={0.003} smoothness={2} position={[0, SIZE.base / 2, 0]}>
        <meshStandardMaterial map={walnut} roughness={0.55} />
      </RoundedBox>
      {walls.map(([x, z, w, l], i) => (
        <RoundedBox
          key={i}
          args={[w, SIZE.rim, l]}
          radius={0.004}
          smoothness={2}
          position={[x, SIZE.base + SIZE.rim / 2 - 0.002, z]}
        >
          <meshStandardMaterial map={walnut} roughness={0.55} />
        </RoundedBox>
      ))}
      <Phone position={[0.055, innerY, 0.01]} rotationY={-0.1} />
      <Glasses position={[-0.07, innerY, 0.03]} rotationY={0.25} />
    </group>
  )
}
