import { useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import { SHELF_KEYBOARD, SHELF_TOP_Y } from '../layout'
import { buildKeys, repeat } from './keyLayout'
import KeyCaps from './KeyCaps'

const UNIT = 0.0185
const CASE_HEIGHT = 0.008
const CAP_HEIGHT = 0.004
const CASE_COLOR = '#1d1f27'
const CAP_COLOR = '#2e313b'

/** Full-size low-profile keyboard, every row 22 units wide. */
const ROWS = [
  repeat(22),
  repeat(22),
  repeat(22),
  repeat(22),
  repeat(22),
  [1.5, 1.5, 1.5, 8, 1.5, ...repeat(8)],
]

/** Slim wireless keyboard resting on the walnut shelf. */
export default function ShelfKeyboard() {
  const keys = useMemo(() => buildKeys(ROWS, UNIT, () => CAP_COLOR), [])
  const width = 22 * UNIT + 0.012
  const depth = ROWS.length * UNIT + 0.014

  return (
    <group position={[SHELF_KEYBOARD.x, SHELF_TOP_Y, SHELF_KEYBOARD.z]}>
      <RoundedBox args={[width, CASE_HEIGHT, depth]} radius={0.003} smoothness={2} position={[0, CASE_HEIGHT / 2, 0]}>
        <meshStandardMaterial color={CASE_COLOR} roughness={0.4} metalness={0.5} />
      </RoundedBox>
      <group position={[0, CASE_HEIGHT, 0]}>
        <KeyCaps keys={keys} unit={UNIT} height={CAP_HEIGHT} gap={0.004} roughness={0.5} />
      </group>
    </group>
  )
}
