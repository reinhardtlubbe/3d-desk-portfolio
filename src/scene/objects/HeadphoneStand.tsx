import { HEADPHONES, SHELF_TOP_Y } from '../layout'
import Headphones from './Headphones'

const ALUMINIUM = '#b8bbc4'
const BASE = { radius: 0.045, height: 0.008 }
const POLE = { radius: 0.006, height: 0.165 }
/** Horizontal bar the headband rests on. */
const CRADLE = { width: 0.06, radius: 0.008 }

/** Aluminium headphone stand on the shelf with a pair of headphones hanging from it. */
export default function HeadphoneStand() {
  const cradleY = BASE.height + POLE.height
  return (
    <group position={[HEADPHONES.x, SHELF_TOP_Y, HEADPHONES.z]}>
      <mesh position={[0, BASE.height / 2, 0]}>
        <cylinderGeometry args={[BASE.radius, BASE.radius, BASE.height, 40]} />
        <meshStandardMaterial color={ALUMINIUM} metalness={0.85} roughness={0.35} />
      </mesh>
      <mesh position={[0, BASE.height + POLE.height / 2, 0]}>
        <cylinderGeometry args={[POLE.radius, POLE.radius, POLE.height, 16]} />
        <meshStandardMaterial color={ALUMINIUM} metalness={0.85} roughness={0.35} />
      </mesh>
      {/* Cradle bar runs front-to-back so the headband drapes over it side to side. */}
      <mesh position={[0, cradleY, 0]} rotation-x={Math.PI / 2}>
        <capsuleGeometry args={[CRADLE.radius, CRADLE.width, 4, 16]} />
        <meshStandardMaterial color={ALUMINIUM} metalness={0.85} roughness={0.35} />
      </mesh>
      {/* Headband's inner top rests on the cradle's top surface. */}
      <group position={[0, cradleY + CRADLE.radius, 0]}>
        <Headphones />
      </group>
    </group>
  )
}
