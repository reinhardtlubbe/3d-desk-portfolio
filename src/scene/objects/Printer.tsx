import { RoundedBox } from '@react-three/drei'
import { PRINTER } from '../layout'
import GameConsole from './GameConsole'

const BODY = { w: 0.25, h: 0.15, d: 0.27 }
const BODY_COLOR = '#18191e'

/** Compact laser printer at the right of the desk, with the game console docked on top. */
export default function Printer() {
  return (
    <group position={[PRINTER.x, 0, PRINTER.z]}>
      <RoundedBox args={[BODY.w, BODY.h, BODY.d]} radius={0.008} smoothness={3} position={[0, BODY.h / 2, 0]}>
        <meshStandardMaterial color={BODY_COLOR} roughness={0.45} metalness={0.15} />
      </RoundedBox>
      {/* Scanner lid seam */}
      <mesh position={[0, BODY.h - 0.022, BODY.d / 2 + 0.0005]}>
        <planeGeometry args={[BODY.w - 0.02, 0.0015]} />
        <meshBasicMaterial color="#000" />
      </mesh>
      {/* Paper output slot */}
      <mesh position={[0, BODY.h * 0.42, BODY.d / 2 + 0.0005]}>
        <planeGeometry args={[BODY.w * 0.7, 0.012]} />
        <meshBasicMaterial color="#050506" />
      </mesh>
      {/* Status LED */}
      <mesh position={[BODY.w / 2 - 0.025, BODY.h - 0.04, BODY.d / 2 + 0.0006]}>
        <circleGeometry args={[0.003, 16]} />
        <meshBasicMaterial color={[0.6, 1.6, 2.4]} toneMapped={false} />
      </mesh>
      <GameConsole position={[0.02, BODY.h, -0.02]} rotationY={-0.15} />
    </group>
  )
}
