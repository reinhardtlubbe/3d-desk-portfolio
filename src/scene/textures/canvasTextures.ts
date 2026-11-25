import * as THREE from 'three'

/**
 * Small procedural textures drawn on 2D canvases, so the scene needs no image assets.
 * Each function returns a fresh texture; call them inside useMemo.
 */

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  return { canvas, ctx: canvas.getContext('2d')! }
}

function toTexture(canvas: HTMLCanvasElement, srgb = true) {
  const texture = new THREE.CanvasTexture(canvas)
  if (srgb) texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8
  return texture
}

/** Seeded PRNG so procedural textures look the same on every load. */
function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Walnut: warm brown base with long thin grain streaks running along the texture's width. */
export function makeWalnutTexture() {
  const { canvas, ctx } = makeCanvas(1024, 256)
  const rand = mulberry32(7)
  ctx.fillStyle = '#7a4e31'
  ctx.fillRect(0, 0, 1024, 256)
  for (let i = 0; i < 220; i++) {
    const y = rand() * 256
    const dark = rand() > 0.45
    ctx.strokeStyle = dark
      ? `rgba(40, 22, 12, ${0.15 + rand() * 0.35})`
      : `rgba(150, 100, 65, ${0.08 + rand() * 0.18})`
    ctx.lineWidth = 0.5 + rand() * 2.5
    ctx.beginPath()
    ctx.moveTo(0, y)
    // Gentle waviness so the grain does not look ruled.
    for (let x = 0; x <= 1024; x += 64) {
      ctx.lineTo(x, y + Math.sin(x * 0.004 + i) * (2 + rand() * 4))
    }
    ctx.stroke()
  }
  const texture = toTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  return texture
}

/** Felt: fine monochrome noise, used as a bump/roughness-style detail on the desk mat. */
export function makeFeltTexture() {
  const size = 256
  const { canvas, ctx } = makeCanvas(size, size)
  const rand = mulberry32(42)
  const img = ctx.createImageData(size, size)
  for (let i = 0; i < img.data.length; i += 4) {
    const v = 66 + rand() * 26
    img.data[i] = v
    img.data[i + 1] = v
    img.data[i + 2] = v + 3
    img.data[i + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
  const texture = toTexture(canvas)
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(4, 2)
  return texture
}

/**
 * Placeholder wallpaper for the main monitor (Phase 2 replaces it with live HTML).
 * Soft overlapping colour blobs in the style of a modern macOS wallpaper, plus a menu bar and dock.
 */
export function makeWallpaperTexture(aspect: number) {
  const w = 1024
  const h = Math.round(w / aspect)
  const { canvas, ctx } = makeCanvas(w, h)

  ctx.fillStyle = '#0a0716'
  ctx.fillRect(0, 0, w, h)

  const blobs: [number, number, number, string][] = [
    [0.3, 0.35, 0.55, 'rgba(120, 60, 255, 0.85)'],
    [0.62, 0.28, 0.45, 'rgba(60, 90, 255, 0.8)'],
    [0.38, 0.65, 0.5, 'rgba(255, 60, 130, 0.85)'],
    [0.6, 0.78, 0.45, 'rgba(255, 150, 60, 0.9)'],
  ]
  ctx.globalCompositeOperation = 'lighter'
  for (const [bx, by, r, color] of blobs) {
    const g = ctx.createRadialGradient(bx * w, by * h, 0, bx * w, by * h, r * w)
    g.addColorStop(0, color)
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
  }
  ctx.globalCompositeOperation = 'source-over'

  // Menu bar
  ctx.fillStyle = 'rgba(10, 8, 25, 0.45)'
  ctx.fillRect(0, 0, w, 22)
  // Dock
  const dockW = w * 0.46
  ctx.fillStyle = 'rgba(255, 255, 255, 0.16)'
  ctx.beginPath()
  ctx.roundRect((w - dockW) / 2, h - 58, dockW, 46, 14)
  ctx.fill()
  const icons = 7
  const iconColors = ['#5b8cff', '#ff6b8b', '#ffb547', '#4fd18b', '#a77bff', '#4cc9f0', '#f7f7f7']
  for (let i = 0; i < icons; i++) {
    ctx.fillStyle = iconColors[i]
    ctx.beginPath()
    ctx.roundRect((w - dockW) / 2 + 22 + i * ((dockW - 44) / icons), h - 50, 30, 30, 8)
    ctx.fill()
  }
  return toTexture(canvas)
}

/** Placeholder terminal for the portrait monitor (Phase 4 animates it). */
export function makeTerminalTexture(aspect: number) {
  const w = 512
  const h = Math.round(w / aspect)
  const { canvas, ctx } = makeCanvas(w, h)
  ctx.fillStyle = '#0b0e16'
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = '#161b27'
  ctx.fillRect(0, 0, w, 30)
  ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
    ctx.fillStyle = c
    ctx.beginPath()
    ctx.arc(18 + i * 18, 15, 5, 0, Math.PI * 2)
    ctx.fill()
  })

  const lines: [string, string][] = [
    ['#7aa2ff', '~/portfolio $ git log --oneline'],
    ['#e2c08d', 'a3f9c21 feat: desk scene + glow'],
    ['#e2c08d', '9b1d004 feat: lock screen'],
    ['#e2c08d', '4c77e8a chore: init vite + r3f'],
    ['', ''],
    ['#7aa2ff', '~/portfolio $ cat learning.txt'],
    ['#9be29b', '> three.js / react-three-fiber'],
    ['#9be29b', '> TypeScript patterns'],
    ['#9be29b', '> PostgreSQL performance'],
    ['', ''],
    ['#7aa2ff', '~/portfolio $ _'],
  ]
  ctx.font = '500 20px "JetBrains Mono", ui-monospace, monospace'
  lines.forEach(([color, text], i) => {
    ctx.fillStyle = color
    ctx.fillText(text, 18, 70 + i * 32)
  })
  return toTexture(canvas)
}

/** Soft radial glow sprite used for the coloured light wash on the wall. */
export function makeGlowTexture() {
  const size = 256
  const { canvas, ctx } = makeCanvas(size, size)
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.45)')
  g.addColorStop(0.7, 'rgba(255,255,255,0.1)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return toTexture(canvas, false)
}
