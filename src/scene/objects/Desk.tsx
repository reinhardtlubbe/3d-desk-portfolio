import { RoundedBox } from '@react-three/drei'
import { DESK, FLOOR_Y } from '../layout'

const TOP_COLOR = '#111115'
const LEG_COLOR = '#0a0a0d'

/** Matte black desk: a slab top and two panel legs. */
export default function Desk() {
  const legX = DESK.width / 2 - 0.1
  return (
    <group>
      <RoundedBox
        args={[DESK.width, DESK.thickness, DESK.depth]}
        radius={0.008}
        smoothness={3}
        position={[0, -DESK.thickness / 2, 0]}
      >
        <meshStandardMaterial color={TOP_COLOR} roughness={0.55} metalness={0.1} />
      </RoundedBox>
      {[-legX, legX].map((x) => (
        <mesh key={x} position={[x, FLOOR_Y + DESK.legHeight / 2, 0]}>
          <boxGeometry args={[0.05, DESK.legHeight, DESK.depth - 0.12]} />
          <meshStandardMaterial color={LEG_COLOR} roughness={0.6} />
        </mesh>
      ))}
    </group>
  )
}
