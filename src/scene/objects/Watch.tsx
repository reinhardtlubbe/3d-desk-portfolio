import { DESK_MAT, WATCH } from '../layout'

const STRAP_COLOR = '#5b2d8f'
const STRAP = { w: 0.022, h: 0.003, length: 0.22 }
const CASE = { radius: 0.023, height: 0.012 }

/** Smartwatch lying flat: purple strap with a round dark case and a dim lit face. */
export default function Watch() {
  const y = DESK_MAT.thickness
  return (
    <group position={[WATCH.x, y, WATCH.z]} rotation-y={WATCH.rotationY}>
      <mesh position={[0, STRAP.h / 2, 0]}>
        <boxGeometry args={[STRAP.w, STRAP.h, STRAP.length]} />
        <meshStandardMaterial color={STRAP_COLOR} roughness={0.8} />
      </mesh>
      {/* Buckle */}
      <mesh position={[0, STRAP.h + 0.001, STRAP.length / 2 - 0.02]}>
        <boxGeometry args={[STRAP.w + 0.003, 0.003, 0.008]} />
        <meshStandardMaterial color="#8a8d96" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, STRAP.h + CASE.height / 2, 0]}>
        <cylinderGeometry args={[CASE.radius, CASE.radius, CASE.height, 40]} />
        <meshStandardMaterial color="#2a2b31" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, STRAP.h + CASE.height + 0.0004, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[CASE.radius * 0.82, 40]} />
        <meshStandardMaterial color="#0d0f16" emissive="#3b3fff" emissiveIntensity={0.25} roughness={0.15} />
      </mesh>
      {/* Bezel ring */}
      <mesh position={[0, STRAP.h + CASE.height, 0]} rotation-x={-Math.PI / 2}>
        <torusGeometry args={[CASE.radius * 0.9, 0.0018, 8, 40]} />
        <meshStandardMaterial color="#c9a26a" metalness={0.9} roughness={0.3} />
      </mesh>
    </group>
  )
}
