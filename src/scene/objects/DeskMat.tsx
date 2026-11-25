import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import { DESK_MAT } from '../layout'
import { makeFeltTexture } from '../textures/canvasTextures'

/** Grey felt desk mat. The noise texture gives it a soft fibrous look up close. */
export default function DeskMat() {
  const felt = useMemo(makeFeltTexture, [])
  return (
    <RoundedBox
      args={[DESK_MAT.width, DESK_MAT.thickness, DESK_MAT.depth]}
      radius={0.0019}
      smoothness={2}
      position={[DESK_MAT.x, DESK_MAT.thickness / 2, DESK_MAT.z]}
    >
      <meshStandardMaterial map={felt} color="#ffffff" roughness={1} />
    </RoundedBox>
  )
}
