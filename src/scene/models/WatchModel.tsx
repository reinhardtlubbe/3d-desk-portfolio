import { DESK_MAT, WATCH } from '../layout'
import Watch from '../objects/Watch'
import FittedModel from './FittedModel'
import ModelSlot from './ModelSlot'

/** Strap length laid flat, end to end (metres; the real model measures 24 cm). */
const LENGTH = 0.24
/**
 * The file stands the watch upright: strap along y, face pointing −x.
 * Rotating −90° about z turns the face up and lays the strap along x.
 */
const LAY_FLAT: [number, number, number] = [0, 0, -Math.PI / 2]

/** Smartwatch on the mat ("Wristwatch" by SamRi, CC BY 4.0), with the code-built watch as fallback. */
export default function WatchModel() {
  return (
    <ModelSlot fallback={<Watch />}>
      {/* The procedural strap runs along its local z; the model's runs along x, hence the extra 90°. */}
      <group position={[WATCH.x, DESK_MAT.thickness, WATCH.z]} rotation-y={WATCH.rotationY + Math.PI / 2}>
        <FittedModel url="/models/wristwatch.glb" size={LENGTH} axis="x" rotation={LAY_FLAT} />
      </group>
    </ModelSlot>
  )
}
