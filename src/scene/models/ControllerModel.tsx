import { CONTROLLER, DESK_MAT } from '../layout'
import Controller from '../objects/Controller'
import FittedModel from './FittedModel'
import ModelSlot from './ModelSlot'

/** Real DualSense width (≈ 16 cm). */
const WIDTH = 0.16
/** The file stands the controller on its edge facing +z; tip it back to lie flat, face up. */
const LAY_FLAT: [number, number, number] = [-Math.PI / 2, 0, 0]

/** Game controller on the mat (Sketchfab model, see credits), with the code-built pad as fallback. */
export default function ControllerModel() {
  return (
    <ModelSlot fallback={<Controller />}>
      <group position={[CONTROLLER.x, DESK_MAT.thickness, CONTROLLER.z]} rotation-y={CONTROLLER.rotationY}>
        <FittedModel url="/models/ps5_controller.glb" size={WIDTH} axis="x" rotation={LAY_FLAT} />
      </group>
    </ModelSlot>
  )
}
