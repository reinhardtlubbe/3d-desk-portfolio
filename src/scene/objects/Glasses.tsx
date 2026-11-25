const FRAME_COLOR = '#2b2420'
const LENS_RADIUS = 0.022
const WIRE = 0.0016
/** Distance between the two lens centres. */
const LENS_SPACING = 0.054
const ARM_LENGTH = 0.13

interface GlassesProps {
  position?: [number, number, number]
  rotationY?: number
}

/** Thin round wire-frame glasses, folded open and lying flat. Position = centre of the bridge. */
export default function Glasses({ position = [0, 0, 0], rotationY = 0 }: GlassesProps) {
  return (
    <group position={position} rotation-y={rotationY}>
      {[-1, 1].map((side) => (
        <group key={side}>
          {/* Lens rim lying flat */}
          <mesh position={[(side * LENS_SPACING) / 2, LENS_RADIUS * 0.15, 0]} rotation-x={-Math.PI / 2 + 0.15}>
            <torusGeometry args={[LENS_RADIUS, WIRE, 8, 40]} />
            <meshStandardMaterial color={FRAME_COLOR} metalness={0.7} roughness={0.35} />
          </mesh>
          {/* Arm running back from the outer edge */}
          <mesh position={[side * (LENS_SPACING / 2 + LENS_RADIUS), WIRE, -ARM_LENGTH / 2]} rotation-x={Math.PI / 2}>
            <cylinderGeometry args={[WIRE, WIRE, ARM_LENGTH, 6]} />
            <meshStandardMaterial color={FRAME_COLOR} metalness={0.7} roughness={0.35} />
          </mesh>
        </group>
      ))}
      {/* Bridge */}
      <mesh position={[0, LENS_RADIUS * 0.3, 0.004]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[WIRE, WIRE, LENS_SPACING - LENS_RADIUS * 2 + 0.004, 6]} />
        <meshStandardMaterial color={FRAME_COLOR} metalness={0.7} roughness={0.35} />
      </mesh>
    </group>
  )
}
