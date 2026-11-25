import { DESK_MAT, MOUSE } from '../layout'

/** Half-ellipsoid radii (metres): width, height, length. */
const SIZE = { x: 0.03, y: 0.0135, z: 0.062 }

/** White wireless mouse. A stretched sphere; its lower half is hidden in the mat. */
export default function Mouse() {
  return (
    <group position={[MOUSE.x, DESK_MAT.thickness, MOUSE.z]} rotation-y={MOUSE.rotationY}>
      <mesh scale={[SIZE.x, SIZE.y, SIZE.z]}>
        <sphereGeometry args={[1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#e8e8ee" roughness={0.35} />
      </mesh>
      {/* Button split line */}
      <mesh position={[0, SIZE.y * 0.82, -SIZE.z * 0.45]}>
        <boxGeometry args={[0.0012, 0.004, SIZE.z * 0.6]} />
        <meshStandardMaterial color="#9a9aa4" />
      </mesh>
    </group>
  )
}
