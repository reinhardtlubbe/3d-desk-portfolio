import { useEffect, useMemo } from 'react'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import { useNow } from '../../hooks/useNow'
import { DESK_CLOCK } from '../layout'

const BODY = { w: 0.16, h: 0.07, d: 0.035 }
const LIT = '#eef4ff'
const UNLIT = 'rgba(255, 255, 255, 0.05)'
/** >1 so the lit segments bloom softly. */
const DIGIT_BRIGHTNESS = 1.6

const CANVAS = { w: 512, h: 220 }
const DIGIT = { w: 90, h: 160, t: 17, y: 30 }
/** x of each digit's left edge, and the colon's centre (canvas px). */
const DIGIT_X = [20, 134, 290, 404]
const COLON_X = 259

/** Which of the 7 segments (a–g) are lit for each digit. */
const SEGMENTS: Record<string, string> = {
  '0': 'abcdef',
  '1': 'bc',
  '2': 'abged',
  '3': 'abgcd',
  '4': 'fgbc',
  '5': 'afgcd',
  '6': 'afgedc',
  '7': 'abc',
  '8': 'abcdefg',
  '9': 'abcdfg',
}

function drawDigit(ctx: CanvasRenderingContext2D, x: number, digit: string) {
  const { w, h, t, y } = DIGIT
  const half = h / 2
  const rects: Record<string, [number, number, number, number]> = {
    a: [x + t, y, w - 2 * t, t],
    g: [x + t, y + half - t / 2, w - 2 * t, t],
    d: [x + t, y + h - t, w - 2 * t, t],
    f: [x, y + t * 0.9, t, half - t * 1.4],
    b: [x + w - t, y + t * 0.9, t, half - t * 1.4],
    e: [x, y + half + t * 0.5, t, half - t * 1.4],
    c: [x + w - t, y + half + t * 0.5, t, half - t * 1.4],
  }
  const lit = SEGMENTS[digit] ?? ''
  for (const [seg, r] of Object.entries(rects)) {
    ctx.fillStyle = lit.includes(seg) ? LIT : UNLIT
    ctx.beginPath()
    ctx.roundRect(...r, t / 2)
    ctx.fill()
  }
}

/** Seven-segment LED clock under the shelf, showing the visitor's local time. Colon blinks. */
export default function DeskClock() {
  const now = useNow()
  const { canvas, texture } = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = CANVAS.w
    canvas.height = CANVAS.h
    const texture = new THREE.CanvasTexture(canvas)
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = 8
    return { canvas, texture }
  }, [])

  const hhmm = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }).replace(/\D/g, '')
  const colonOn = now.getSeconds() % 2 === 0

  useEffect(() => {
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#050507'
    ctx.fillRect(0, 0, CANVAS.w, CANVAS.h)
    hhmm.split('').forEach((d, i) => drawDigit(ctx, DIGIT_X[i], d))
    ctx.fillStyle = colonOn ? LIT : UNLIT
    for (const cy of [DIGIT.y + DIGIT.h * 0.3, DIGIT.y + DIGIT.h * 0.7]) {
      ctx.beginPath()
      ctx.arc(COLON_X, cy, 9, 0, Math.PI * 2)
      ctx.fill()
    }
    texture.needsUpdate = true
  }, [hhmm, colonOn, canvas, texture])

  return (
    <group position={[DESK_CLOCK.x, 0, DESK_CLOCK.z]}>
      <RoundedBox args={[BODY.w, BODY.h, BODY.d]} radius={0.006} smoothness={3} position={[0, BODY.h / 2, 0]}>
        <meshStandardMaterial color="#0b0b0e" roughness={0.3} metalness={0.2} />
      </RoundedBox>
      <mesh position={[0, BODY.h / 2, BODY.d / 2 + 0.0006]}>
        <planeGeometry args={[BODY.w - 0.012, (BODY.w - 0.012) * (CANVAS.h / CANVAS.w)]} />
        <meshBasicMaterial
          map={texture}
          color={[DIGIT_BRIGHTNESS, DIGIT_BRIGHTNESS, DIGIT_BRIGHTNESS]}
          toneMapped={false}
        />
      </mesh>
    </group>
  )
}
