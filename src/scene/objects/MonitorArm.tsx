import { ARM_POLE_Z } from '../layout'

const ARM_COLOR = '#1a1b20'
const POLE_RADIUS = 0.011

interface MonitorArmProps {
  /** World x of the pole. */
  x: number
  /** Height (world y) the arm reaches, usually the monitor's centre. */
  topY: number
  /** World z of the monitor's back, so the link reaches it. */
  monitorBackZ: number
}

/** Desk-clamped pole with a short link reaching forward to the monitor's back. */
export default function MonitorArm({ x, topY, monitorBackZ }: MonitorArmProps) {
  const linkLength = Math.max(monitorBackZ - ARM_POLE_Z, 0.01)
  return (
    <group position={[x, 0, ARM_POLE_Z]}>
      <mesh position={[0, topY / 2, 0]}>
        <cylinderGeometry args={[POLE_RADIUS, POLE_RADIUS, topY, 16]} />
        <meshStandardMaterial color={ARM_COLOR} roughness={0.4} metalness={0.6} />
      </mesh>
      <mesh position={[0, topY, linkLength / 2]}>
        <boxGeometry args={[0.03, 0.03, linkLength]} />
        <meshStandardMaterial color={ARM_COLOR} roughness={0.4} metalness={0.6} />
      </mesh>
      {/* Clamp foot on the desk. */}
      <mesh position={[0, 0.01, 0]}>
        <boxGeometry args={[0.05, 0.02, 0.03]} />
        <meshStandardMaterial color={ARM_COLOR} roughness={0.5} metalness={0.5} />
      </mesh>
    </group>
  )
}
