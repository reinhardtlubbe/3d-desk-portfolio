import { useMemo } from 'react'
import * as THREE from 'three'
import { PLANT } from '../layout'

const POT = { radiusTop: 0.055, radiusBottom: 0.044, height: 0.11, color: '#cfc6b8' }
const SOIL_COLOR = '#2a1d14'
const LEAF_COLORS = ['#2f6b3a', '#3d7a42', '#4b8a44', '#356f3c']

/**
 * Snake-plant leaves: [angle around the pot (rad), distance from centre (m), height (m),
 * outward lean (rad), base width (m)]. Fixed values so the plant looks the same on every load.
 */
const LEAVES: [number, number, number, number, number][] = [
  [0.0, 0.006, 0.31, 0.04, 0.034],
  [0.9, 0.022, 0.27, 0.16, 0.03],
  [1.8, 0.026, 0.23, 0.22, 0.028],
  [2.6, 0.018, 0.29, 0.1, 0.032],
  [3.4, 0.028, 0.2, 0.26, 0.026],
  [4.2, 0.02, 0.26, 0.14, 0.03],
  [5.0, 0.027, 0.22, 0.2, 0.027],
  [5.7, 0.014, 0.28, 0.08, 0.031],
  [1.3, 0.03, 0.17, 0.3, 0.024],
]

/** Flat blade outline: widest a little below the middle, tapering to a point. */
function makeLeafGeometry(width: number, height: number) {
  const s = new THREE.Shape()
  s.moveTo(-width / 2, 0)
  s.quadraticCurveTo(-width * 0.75, height * 0.42, 0, height)
  s.quadraticCurveTo(width * 0.75, height * 0.42, width / 2, 0)
  s.closePath()
  return new THREE.ShapeGeometry(s, 8)
}

/** Potted snake plant on the desk, left of the lamp. Decorative only. */
export default function Plant() {
  const leaves = useMemo(
    () => LEAVES.map(([angle, r, h, lean, w]) => ({ angle, r, lean, geometry: makeLeafGeometry(w, h) })),
    [],
  )
  const soilY = POT.height - 0.008

  return (
    <group position={[PLANT.x, 0, PLANT.z]}>
      {/* Ceramic pot, tapering toward its base */}
      <mesh position={[0, POT.height / 2, 0]}>
        <cylinderGeometry args={[POT.radiusTop, POT.radiusBottom, POT.height, 40]} />
        <meshStandardMaterial color={POT.color} roughness={0.85} />
      </mesh>
      <mesh position={[0, soilY, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[POT.radiusTop - 0.004, 32]} />
        <meshStandardMaterial color={SOIL_COLOR} roughness={1} />
      </mesh>

      {/* Leaves: each blade stands at its spot, faces outward and leans away from the centre. */}
      {leaves.map(({ angle, r, lean, geometry }, i) => (
        <group key={i} position={[Math.cos(angle) * r, soilY, Math.sin(angle) * r]} rotation-y={-angle + Math.PI / 2}>
          {/* +x rotation tips the blade toward local +z, which rotation-y points away from the centre. */}
          <mesh geometry={geometry} rotation-x={lean}>
            <meshStandardMaterial
              color={LEAF_COLORS[i % LEAF_COLORS.length]}
              roughness={0.55}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>
      ))}
    </group>
  )
}
