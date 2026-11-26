import { useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

type Axis = 'x' | 'y' | 'z'

interface FittedModelProps {
  url: string
  /** Real-world size in metres along `axis` after rotation; the model is scaled uniformly to match. */
  size: number
  axis?: Axis
  /** Applied before fitting, to stand the model the right way up / facing forward (radians). */
  rotation?: [number, number, number]
  /** 'bottom' sits the model on y = 0 (a surface); 'top' hangs it from y = 0 (e.g. on a stand). */
  anchor?: 'bottom' | 'top'
  /** Cap on metalness: without an environment map, fully metallic surfaces render almost black. */
  maxMetalness?: number
}

/**
 * Loads a glTF model and normalises it: whatever units and pivot the file uses, the result is
 * centred on x/z, anchored on y, and scaled so `axis` measures `size` metres.
 */
export default function FittedModel({
  url,
  size,
  axis = 'x',
  rotation = [0, 0, 0],
  anchor = 'bottom',
  maxMetalness = 0.6,
}: FittedModelProps) {
  const { scene } = useGLTF(url)

  const fitted = useMemo(() => {
    const model = scene.clone(true)
    model.rotation.set(...rotation)
    const wrapper = new THREE.Group()
    wrapper.add(model)
    wrapper.updateMatrixWorld(true)

    const box = new THREE.Box3().setFromObject(model)
    const dims = box.getSize(new THREE.Vector3())
    const centre = box.getCenter(new THREE.Vector3())
    // Move the model so its anchor point is at the wrapper's origin, then scale the wrapper.
    model.position.sub(new THREE.Vector3(centre.x, anchor === 'bottom' ? box.min.y : box.max.y, centre.z))
    wrapper.scale.setScalar(size / dims[axis])

    model.traverse((obj) => {
      const mesh = obj as THREE.Mesh
      if (!mesh.isMesh) return
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material]
      materials.forEach((m) => {
        const mat = m as THREE.MeshPhysicalMaterial
        // Transmission (glass) costs an extra full-scene render pass; plain transparency is enough here.
        if (mat.transmission > 0) {
          mat.transmission = 0
          mat.transparent = true
          mat.opacity = Math.min(mat.opacity, 0.55)
        }
        if (mat.metalness > maxMetalness) mat.metalness = maxMetalness
      })
    })
    return wrapper
  }, [scene, size, axis, anchor, maxMetalness, rotation[0], rotation[1], rotation[2]]) // eslint-disable-line react-hooks/exhaustive-deps

  return <primitive object={fitted} />
}
