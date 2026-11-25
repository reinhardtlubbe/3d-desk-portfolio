import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { NEON_SIGN } from '../layout'

export const SIGN_TEXT = 'OPEN TO WORK'
const BOX = { w: 0.2, h: 0.07, d: 0.05 }
const ACRYLIC = '#a6ff3c'
const TEXT_COLOR = '#1b4a05'
/** >1 pushes the acrylic above the bloom threshold, so it glows like the reference sign. */
const GLOW = 1.35
const CANVAS = { w: 640, h: 224 }

function drawSign(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(CANVAS.w / 2, CANVAS.h / 2, 10, CANVAS.w / 2, CANVAS.h / 2, CANVAS.w / 1.6)
  g.addColorStop(0, '#c4ff6a')
  g.addColorStop(1, ACRYLIC)
  ctx.fillStyle = g
  ctx.fillRect(0, 0, CANVAS.w, CANVAS.h)
  ctx.fillStyle = TEXT_COLOR
  ctx.font = '800 92px Inter, system-ui, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(SIGN_TEXT, CANVAS.w / 2, CANVAS.h / 2 + 4, CANVAS.w - 60)
}

/** Glowing lime acrylic block under the shelf reading "OPEN TO WORK". */
export default function NeonSign() {
  const { canvas, texture } = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = CANVAS.w
    canvas.height = CANVAS.h
    drawSign(canvas)
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    return { canvas, texture }
  }, [])

  // Redraw once the web font has loaded so the canvas text uses Inter, not the fallback.
  useEffect(() => {
    let cancelled = false
    document.fonts.load('800 92px Inter').then(() => {
      if (cancelled) return
      drawSign(canvas)
      texture.needsUpdate = true
    })
    return () => {
      cancelled = true
    }
  }, [canvas, texture])

  return (
    <group position={[NEON_SIGN.x, BOX.h / 2, NEON_SIGN.z]}>
      <mesh>
        <boxGeometry args={[BOX.w, BOX.h, BOX.d]} />
        <meshBasicMaterial color={new THREE.Color(ACRYLIC).multiplyScalar(GLOW * 0.8)} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, BOX.d / 2 + 0.0006]}>
        <planeGeometry args={[BOX.w, BOX.h]} />
        <meshBasicMaterial map={texture} color={[GLOW, GLOW, GLOW]} toneMapped={false} />
      </mesh>
    </group>
  )
}
