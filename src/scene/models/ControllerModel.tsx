import { CONTROLLER, DESK_MAT } from '../layout'
import Controller from '../objects/Controller'
import FittedModel from './FittedModel'
import ModelSlot from './ModelSlot'

/** Real DualSense width (≈ 16 cm). */
const WIDTH = 0.16
/**
 * The file poses the controller as if held: face toward +z, tilted ~32° up (the thumbstick axis
 * points along (0, 0.53, 0.85)). Rotating −58° about x turns that axis straight up, so it lies flat,
 * face up, with the triggers away from the viewer and the grips toward them.
 */
const LAY_FLAT: [number, number, number] = [-Math.atan2(0.85, 0.53), 0, 0]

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
