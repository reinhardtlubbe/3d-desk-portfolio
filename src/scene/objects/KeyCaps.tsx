import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import type { KeySpec } from './keyLayout'

interface KeyCapsProps {
  keys: KeySpec[]
  unit: number
  height: number
  /** Gap between neighbouring caps, in metres. */
  gap?: number
  roughness?: number
}

const dummy = new THREE.Object3D()
const color = new THREE.Color()

/** All keycaps of one keyboard in a single instanced draw call. Origin = bottom of the caps. */
export default function KeyCaps({ keys, unit, height, gap = 0.003, roughness = 0.7 }: KeyCapsProps) {
  const ref = useRef<THREE.InstancedMesh>(null)

  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    keys.forEach((k, i) => {
      dummy.position.set(k.x, height / 2, k.z)
      dummy.scale.set(k.w * unit - gap, height, unit - gap)
      dummy.updateMatrix()
      mesh.setMatrixAt(i, dummy.matrix)
      mesh.setColorAt(i, color.set(k.color))
    })
    mesh.instanceMatrix.needsUpdate = true
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true
  }, [keys, unit, height, gap])

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, keys.length]}>
      <boxGeometry />
      <meshStandardMaterial roughness={roughness} />
    </instancedMesh>
  )
}
