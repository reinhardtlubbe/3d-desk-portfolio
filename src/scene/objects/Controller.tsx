import { RoundedBox } from '@react-three/drei'
import { CONTROLLER, DESK_MAT } from '../layout'

const BODY_COLOR = '#16171b'
const DETAIL_COLOR = '#2a2c33'
/** Grips splay outward and back from the body (radians). */
const GRIP_SPLAY = 0.45

/** Black gamepad lying on the mat: body, two grips, thumbsticks, face buttons and d-pad. */
export default function Controller() {
  return (
    <group position={[CONTROLLER.x, DESK_MAT.thickness + 0.016, CONTROLLER.z]} rotation-y={CONTROLLER.rotationY}>
      <RoundedBox args={[0.12, 0.03, 0.065]} radius={0.012} smoothness={4}>
        <meshStandardMaterial color={BODY_COLOR} roughness={0.55} />
      </RoundedBox>
      {/* Grips: capsules angled toward the user */}
      {[-1, 1].map((side) => (
        <mesh
          key={side}
          position={[side * 0.052, -0.003, 0.03]}
          rotation={[Math.PI / 2 - 0.2, 0, -side * GRIP_SPLAY]}
        >
          <capsuleGeometry args={[0.02, 0.04, 6, 16]} />
          <meshStandardMaterial color={BODY_COLOR} roughness={0.55} />
        </mesh>
      ))}
      {/* Thumbsticks: left upper, right lower (offset layout) */}
      {[
        [-0.033, -0.008],
        [0.018, 0.016],
      ].map(([x, z]) => (
        <mesh key={x} position={[x, 0.019, z]}>
          <cylinderGeometry args={[0.009, 0.007, 0.012, 20]} />
          <meshStandardMaterial color={DETAIL_COLOR} roughness={0.7} />
        </mesh>
      ))}
      {/* Face buttons */}
      {[
        [0.038, -0.018],
        [0.046, -0.01],
        [0.03, -0.01],
        [0.038, -0.002],
      ].map(([x, z]) => (
        <mesh key={`${x}${z}`} position={[x, 0.0155, z]}>
          <sphereGeometry args={[0.0042, 12, 8]} />
          <meshStandardMaterial color={DETAIL_COLOR} roughness={0.4} />
        </mesh>
      ))}
      {/* D-pad */}
      <mesh position={[-0.016, 0.0155, 0.016]}>
        <boxGeometry args={[0.014, 0.003, 0.005]} />
        <meshStandardMaterial color={DETAIL_COLOR} />
      </mesh>
      <mesh position={[-0.016, 0.0155, 0.016]}>
        <boxGeometry args={[0.005, 0.003, 0.014]} />
        <meshStandardMaterial color={DETAIL_COLOR} />
      </mesh>
    </group>
  )
}
