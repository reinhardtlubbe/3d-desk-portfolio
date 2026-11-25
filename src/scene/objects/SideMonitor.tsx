import { useEffect, useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import { SIDE_MONITOR as M } from '../layout'
import { createTerminalScreen } from '../textures/terminalScreen'
import MonitorArm from './MonitorArm'

const BEZEL = 0.007
const PANEL_DEPTH = 0.016
const HOUSING_DEPTH = 0.02

/** Decorative portrait monitor on the left showing an animated terminal. Not interactive. */
export default function SideMonitor() {
  const terminal = useMemo(() => createTerminalScreen(M.width / M.height), [])
  useEffect(() => () => terminal.dispose(), [terminal])
  // Approximate back z for the arm link (the panel is only slightly rotated).
  const backZ = M.z - PANEL_DEPTH / 2 - HOUSING_DEPTH

  return (
    <group>
      <group position={[M.x, M.y, M.z]} rotation-y={M.rotationY}>
        <RoundedBox args={[M.width + BEZEL * 2, M.height + BEZEL * 2, PANEL_DEPTH]} radius={0.004} smoothness={3}>
          <meshStandardMaterial color="#09090c" roughness={0.35} metalness={0.4} />
        </RoundedBox>
        <mesh position={[0, 0, PANEL_DEPTH / 2 + 0.0005]}>
          <planeGeometry args={[M.width, M.height]} />
          <meshBasicMaterial map={terminal.texture} toneMapped={false} />
        </mesh>
        <mesh position={[0, 0, -PANEL_DEPTH / 2 - HOUSING_DEPTH / 2]}>
          <boxGeometry args={[M.width * 0.6, M.height * 0.4, HOUSING_DEPTH]} />
          <meshStandardMaterial color="#121217" roughness={0.5} />
        </mesh>
      </group>
      <MonitorArm x={M.x + 0.02} topY={M.y} monitorBackZ={backZ} />
    </group>
  )
}
