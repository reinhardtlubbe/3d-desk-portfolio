import { DESK_MAT, MOUSE } from '../layout'
import Mouse from '../objects/Mouse'
import FittedModel from './FittedModel'
import ModelSlot from './ModelSlot'

/** Real Magic Trackpad 2 width (16 cm); the file is already in metres, lying flat. */
const WIDTH = 0.16

/** Trackpad beside the keyboard, in the mouse's spot (Sketchfab model, see credits). */
export default function TrackpadModel() {
  return (
    <ModelSlot fallback={<Mouse />}>
      <group position={[MOUSE.x + 0.02, DESK_MAT.thickness, MOUSE.z]} rotation-y={-0.05}>
        <FittedModel url="/models/magic_trackpad_2.glb" size={WIDTH} axis="x" />
      </group>
    </ModelSlot>
  )
}
