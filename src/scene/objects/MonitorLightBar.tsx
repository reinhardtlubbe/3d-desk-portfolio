import { MAIN_MONITOR as M } from '../layout'

const LENGTH = 0.46
const RADIUS = 0.009
/** Warm-white LED strip under the bar; >1 blooms a little. */
const LED_COLOR: [number, number, number] = [1.4, 1.3, 1.15]

/** Screen light bar clipped to the top of the main monitor, like the reference photo. */
export default function MonitorLightBar() {
  const top = M.y + M.height / 2 + 0.008
  return (
    <group position={[M.x, top + 0.02, M.z + 0.015]}>
      <mesh rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[RADIUS, RADIUS, LENGTH, 20]} />
        <meshStandardMaterial color="#141519" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, -RADIUS * 0.75, 0.002]} rotation-x={Math.PI / 2}>
        <planeGeometry args={[LENGTH * 0.92, 0.005]} />
        <meshBasicMaterial color={LED_COLOR} toneMapped={false} />
      </mesh>
      {/* Clip that hooks over the monitor's back */}
      <mesh position={[0, -0.014, -0.02]}>
        <boxGeometry args={[0.04, 0.03, 0.025]} />
        <meshStandardMaterial color="#141519" metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  )
}
