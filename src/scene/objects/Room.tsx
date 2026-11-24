import { FLOOR_Y, WALL_Z } from '../layout'

const WALL_COLOR = '#6f7090'
const FLOOR_COLOR = '#0c0c14'

/** Back wall and floor. The wall is light-ish so the coloured lights read as a glow on it. */
export default function Room() {
  return (
    <group>
      <mesh position={[0, 0.9, WALL_Z]}>
        <planeGeometry args={[9, 5]} />
        <meshStandardMaterial color={WALL_COLOR} roughness={0.95} />
      </mesh>
      <mesh rotation-x={-Math.PI / 2} position={[0, FLOOR_Y, WALL_Z + 2.5]}>
        <planeGeometry args={[9, 5]} />
        <meshStandardMaterial color={FLOOR_COLOR} roughness={0.8} />
      </mesh>
    </group>
  )
}
