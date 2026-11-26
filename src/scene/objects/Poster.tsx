import { useEffect, useState } from 'react'
import * as THREE from 'three'
import { WALL_Z } from '../layout'

const FRAME = { border: 0.012, depth: 0.014, color: '#0c0c10' }
/** Lets the print read in the dark room without looking like a screen (well below the bloom threshold). */
const SELF_LIGHT = 0.3

interface PosterProps {
  /** Image in /public (any aspect ratio; ~1200 px on the long side is plenty). */
  url: string
  /** Centre of the poster on the wall (metres). */
  x: number
  y: number
  maxWidth: number
  maxHeight: number
}

/**
 * Framed print hanging on the wall. Sized from the image's own aspect ratio and capped to
 * maxWidth/maxHeight. If the file is missing, nothing renders.
 */
export default function Poster({ url, x, y, maxWidth, maxHeight }: PosterProps) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null)

  useEffect(() => {
    let alive = true
    let loaded: THREE.Texture | null = null
    new THREE.TextureLoader().load(
      url,
      (t) => {
        loaded = t
        if (!alive) return t.dispose()
        t.colorSpace = THREE.SRGBColorSpace
        t.anisotropy = 8
        setTexture(t)
      },
      undefined,
      () => {
        // Image not uploaded yet: render nothing.
      },
    )
    return () => {
      alive = false
      loaded?.dispose()
    }
  }, [url])

  if (!texture) return null

  const image = texture.image as { width: number; height: number }
  const aspect = image.width / image.height
  let h = maxHeight
  let w = h * aspect
  if (w > maxWidth) {
    w = maxWidth
    h = w / aspect
  }

  return (
    <group position={[x, y, WALL_Z]}>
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
