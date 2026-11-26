/** Over-ear headphones. Origin = the inside top of the headband (where it rests on a stand). */

const BAND = { radius: 0.075, tube: 0.011 }
const CUP = { radius: 0.042, depth: 0.03 }
/** How far below the band's ends the ear-cup centres sit (the sliders). */
const SLIDER = 0.026
const SHELL = '#222329'
const CUSHION = '#131317'
const METAL = '#9a9ca5'

export default function Headphones() {
  // Torus centre, placed so the band's inner top edge sits at the origin.
  const centreY = -(BAND.radius - BAND.tube)
  const cupY = centreY - SLIDER
  const cupX = BAND.radius + 0.004

  return (
    <group>
      {/* Headband: the upper half of a torus in the x–y plane. */}
      <mesh position={[0, centreY, 0]}>
        <torusGeometry args={[BAND.radius, BAND.tube, 12, 48, Math.PI]} />
        <meshStandardMaterial color={SHELL} roughness={0.5} />
      </mesh>
      {/* Padded strip under the band. */}
      <mesh position={[0, centreY, 0]}>
        <torusGeometry args={[BAND.radius - BAND.tube, BAND.tube * 0.55, 8, 32, Math.PI * 0.6]} />
        <meshStandardMaterial color={CUSHION} roughness={0.9} />
      </mesh>

      {[-1, 1].map((side) => (
        <group key={side}>
          {/* Metal slider from the band end down to the cup. */}
          <mesh position={[side * BAND.radius, centreY - SLIDER / 2, 0]}>
            <boxGeometry args={[0.006, SLIDER, 0.012]} />
            <meshStandardMaterial color={METAL} metalness={0.8} roughness={0.3} />
          </mesh>
          {/* Ear cup: outer shell (cylinder along x) with a cushion ring facing inward. */}
          <group position={[side * cupX, cupY, 0]} rotation-z={Math.PI / 2}>
            <mesh>
              <cylinderGeometry args={[CUP.radius, CUP.radius * 0.92, CUP.depth, 36]} />
              <meshStandardMaterial color={SHELL} roughness={0.45} metalness={0.2} />
            </mesh>
            {/* rotation-z maps local +y to world −x, so +side puts the cushion on the inner face. */}
            <mesh position={[0, side * (CUP.depth / 2), 0]} rotation-x={Math.PI / 2}>
              <torusGeometry args={[CUP.radius * 0.78, CUP.radius * 0.22, 10, 32]} />
              <meshStandardMaterial color={CUSHION} roughness={0.95} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  )
}
