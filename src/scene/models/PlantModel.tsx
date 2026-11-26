import { PLANT } from '../layout'
import Plant from '../objects/Plant'
import FittedModel from './FittedModel'
import ModelSlot from './ModelSlot'

/** Total height of the potted plant, in metres. */
const HEIGHT = 0.34

/** Potted plant (Sketchfab model, see content.ts credits), with the code-built plant as fallback. */
export default function PlantModel() {
  return (
    <ModelSlot fallback={<Plant />}>
      <group position={[PLANT.x, 0, PLANT.z]}>
        <FittedModel url="/models/plant.glb" size={HEIGHT} axis="y" />
      </group>
    </ModelSlot>
  )
}
