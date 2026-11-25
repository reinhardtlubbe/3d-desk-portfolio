import { useEffect, useState } from 'react'
import * as THREE from 'three'
import { POSTER, WALL_Z } from '../layout'

/** Drop the artwork at public/poster.png (any aspect ratio; ~1200 px on the long side is plenty). */
export const POSTER_URL = '/poster.png'
const FRAME = { border: 0.012, depth: 0.014, color: '#0c0c10' }
/** Lets the print read in the dark room without looking like a screen (well below the bloom threshold). */
const SELF_LIGHT = 0.3

/**
 * Framed print hanging on the wall to the right of the monitors, above the printer.
 * Sized from the image's own aspect ratio and capped to POSTER.maxWidth/maxHeight.
 * If the file is missing, nothing renders.
 */
export default function Poster() {
  const [texture, setTexture] = useState<THREE.Texture | null>(null)

  useEffect(() => {
    let alive = true
    let loaded: THREE.Texture | null = null
    new THREE.TextureLoader().load(
      POSTER_URL,
      (t) => {
        loaded = t
        if (!alive) return t.dispose()
        t.colorSpace = THREE.SRGBColorSpace
        t.anisotropy = 8
        setTexture(t)
      },
      undefined,
      () => {
        // No poster uploaded yet: render nothing.
      },
    )
    return () => {
      alive = false
      loaded?.dispose()
    }
  }, [])

  if (!texture) return null

  const image = texture.image as { width: number; height: number }
  const aspect = image.width / image.height
  let h = POSTER.maxHeight
  let w = h * aspect
  if (w > POSTER.maxWidth) {
    w = POSTER.maxWidth
    h = w / aspect
  }

  return (
    <group position={[POSTER.x, POSTER.y, WALL_Z]}>
      <mesh position={[0, 0, FRAME.depth / 2]}>
        <boxGeometry args={[w + FRAME.border * 2, h + FRAME.border * 2, FRAME.depth]} />
        <meshStandardMaterial color={FRAME.color} roughness={0.5} metalness={0.2} />
      </mesh>
      <mesh position={[0, 0, FRAME.depth + 0.0006]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial
          map={texture}
          emissiveMap={texture}
          emissive="#ffffff"
          emissiveIntensity={SELF_LIGHT}
          roughness={0.65}
        />
      </mesh>
    </group>
  )
}
