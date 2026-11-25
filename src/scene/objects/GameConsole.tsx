import { RoundedBox } from '@react-three/drei'

const DOCK = { w: 0.11, h: 0.065, d: 0.035 }
const TABLET = { w: 0.13, h: 0.075, d: 0.012 }
const JOYCON_W = 0.022
const JOYCON_LEFT = '#1fb8e8'
const JOYCON_RIGHT = '#ff4e4e'

interface GameConsoleProps {
  position?: [number, number, number]
  rotationY?: number
}

/** Hybrid handheld console standing in its dock, with blue and red side controllers. */
export default function GameConsole({ position = [0, 0, 0], rotationY = 0 }: GameConsoleProps) {
  return (
    <group position={position} rotation-y={rotationY}>
      <RoundedBox args={[DOCK.w, DOCK.h, DOCK.d]} radius={0.005} smoothness={2} position={[0, DOCK.h / 2, 0]}>
        <meshStandardMaterial color="#17181c" roughness={0.5} />
      </RoundedBox>
      {/* Tablet rising out of the dock, slightly behind its front face */}
      <group position={[0, DOCK.h * 0.55 + TABLET.h / 2, -0.004]}>
        <mesh>
          <boxGeometry args={[TABLET.w, TABLET.h, TABLET.d]} />
          <meshStandardMaterial color="#0c0d10" roughness={0.2} />
        </mesh>
        {[
          [-1, JOYCON_LEFT],
          [1, JOYCON_RIGHT],
        ].map(([side, color]) => (
          <RoundedBox
            key={side as number}
            args={[JOYCON_W, TABLET.h, TABLET.d + 0.004]}
            radius={0.005}
            smoothness={2}
            position={[(side as number) * (TABLET.w / 2 + JOYCON_W / 2 - 0.001), 0, 0]}
          >
            <meshStandardMaterial
              color={color as string}
              emissive={color as string}
              emissiveIntensity={0.25}
              roughness={0.45}
            />
          </RoundedBox>
        ))}
      </group>
    </group>
  )
}
