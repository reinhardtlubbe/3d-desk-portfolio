import { HEADPHONES, SHELF_TOP_Y } from '../layout'
import FittedModel from '../models/FittedModel'
import ModelSlot from '../models/ModelSlot'
import Headphones from './Headphones'

/** Width of the headphones across the ear cups, in metres. */
const HEADPHONES_WIDTH = 0.19
/** The file has the cups front-to-back (along z); turn 90° so they hang left and right. */
const CUPS_LEFT_RIGHT: [number, number, number] = [0, Math.PI / 2, 0]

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
      <ModelSlot
        fallback={
          <group position={[0, cradleY + CRADLE.radius, 0]}>
            <Headphones />
          </group>
        }
      >
        {/* The model is hung by its outer top edge, a band-thickness above the cradle. */}
        <group position={[0, cradleY + CRADLE.radius + 0.012, 0]}>
          <FittedModel
            url="/models/headphones.glb"
            size={HEADPHONES_WIDTH}
            axis="x"
            rotation={CUPS_LEFT_RIGHT}
            anchor="top"
          />
        </group>
      </ModelSlot>
    </group>
  )
}
