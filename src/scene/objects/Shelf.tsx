import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import { SHELF } from '../layout'
import { makeWalnutTexture } from '../textures/canvasTextures'

const LEG_INSET = 0.07

/** Walnut monitor riser: a top board on two solid walnut legs. */
export default function Shelf() {
  const walnut = useMemo(makeWalnutTexture, [])
  const legX = SHELF.width / 2 - LEG_INSET
  return (
    <group position={[SHELF.x, 0, SHELF.z]}>
      <RoundedBox
        args={[SHELF.width, SHELF.thickness, SHELF.depth]}
        radius={0.006}
        smoothness={3}
        position={[0, SHELF.legHeight + SHELF.thickness / 2, 0]}
      >
        <meshStandardMaterial map={walnut} roughness={0.55} />
      </RoundedBox>
      {[-legX, legX].map((x) => (
        <mesh key={x} position={[x, SHELF.legHeight / 2, 0]}>
          <boxGeometry args={[0.03, SHELF.legHeight, SHELF.depth - 0.02]} />
          <meshStandardMaterial map={walnut} roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}
