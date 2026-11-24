import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import { DESK_MAT, MECH_KEYBOARD } from '../layout'
import { buildKeys, repeat } from './keyLayout'
import KeyCaps from './KeyCaps'

const UNIT = 0.019 // 19 mm key pitch
const CASE_HEIGHT = 0.024
const CAP_HEIGHT = 0.01
const CASE_COLOR = '#1b1c21'
const ALPHA_COLOR = '#c9ccd2'
const MOD_COLOR = '#5d636d'
/** Slight typing tilt (radians), back raised. */
const TILT = 0.06

/** 75% layout, every row is 16 units wide. Row 0 = function row. */
const ROWS = [
  repeat(16),
  [...repeat(13), 2, 1],
  [1.5, ...repeat(12), 1.5, 1],
  [1.75, ...repeat(11), 2.25, 1],
  [2.25, ...repeat(10), 1.75, 1, 1],
  [1.25, 1.25, 1.25, 6.25, 1, 1, 1, 1, 1, 1],
]

/** 75% mechanical keyboard on the desk mat, with two-tone grey caps. */
export default function MechanicalKeyboard() {
  const keys = useMemo(
    () =>
      buildKeys(ROWS, UNIT, (row, i, w) => {
        const lastInRow = i === ROWS[row].length - 1
        if (row === 0 || lastInRow) return MOD_COLOR
        if (row === 5) return w > 5 ? ALPHA_COLOR : MOD_COLOR
        return w === 1 ? ALPHA_COLOR : MOD_COLOR
      }),
    [],
  )
  const width = 16 * UNIT + 0.014
  const depth = ROWS.length * UNIT + 0.016

  return (
    // Lifted by a few mm so the tilted front edge does not sink into the mat.
    <group position={[MECH_KEYBOARD.x, DESK_MAT.thickness + 0.004, MECH_KEYBOARD.z]} rotation-x={TILT}>
      <RoundedBox args={[width, CASE_HEIGHT, depth]} radius={0.004} smoothness={3} position={[0, CASE_HEIGHT / 2, 0]}>
        <meshStandardMaterial color={CASE_COLOR} roughness={0.45} metalness={0.3} />
      </RoundedBox>
      <group position={[0, CASE_HEIGHT - 0.003, 0]}>
        <KeyCaps keys={keys} unit={UNIT} height={CAP_HEIGHT} />
      </group>
    </group>
  )
}
