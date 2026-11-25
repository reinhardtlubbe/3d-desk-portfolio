import * as THREE from 'three'

/**
 * Animated terminal drawn to a canvas texture for the decorative portrait monitor.
 * Commands are "typed" one character at a time, their output appears after a short pause,
 * and the whole script loops.
 */

type Line = { prompt: true; text: string } | { prompt?: false; text: string; color: string }

export const TERMINAL_SCRIPT: Line[] = [
  { prompt: true, text: 'whoami' },
  { text: 'reinhardt · software engineer', color: '#e6e6f0' },
  { prompt: true, text: 'cat currently_learning.txt' },
  { text: '> three.js + react-three-fiber', color: '#9be29b' },
  { text: '> TypeScript patterns', color: '#9be29b' },
  { text: '> PostgreSQL performance', color: '#9be29b' },
  { prompt: true, text: 'git log --oneline -4' },
  { text: 'a3f9c21 feat: lamp moods + props', color: '#e2c08d' },
  { text: '60edb5a feat: OS windows + CV', color: '#e2c08d' },
  { text: 'dd09e7c feat: live HTML screen', color: '#e2c08d' },
  { text: 'dee2074 chore: desk scene', color: '#e2c08d' },
  { prompt: true, text: 'npm run build' },
  { text: '✓ built in 0.35s', color: '#7ee0ff' },
]

const PROMPT = '~/portfolio $ '
const PROMPT_COLOR = '#7aa2ff'
const TYPE_MS = 55
const OUTPUT_PAUSE_MS = 350
const LINE_PAUSE_MS = 120
const LOOP_PAUSE_MS = 4000
const CURSOR_BLINK_MS = 530

const CANVAS_W = 512
const FONT_SIZE = 20
const LINE_HEIGHT = 30
const TOP = 70
const LEFT = 18

export interface TerminalScreen {
  texture: THREE.CanvasTexture
  dispose: () => void
}

export function createTerminalScreen(aspect: number): TerminalScreen {
  const canvas = document.createElement('canvas')
  canvas.width = CANVAS_W
  canvas.height = Math.round(CANVAS_W / aspect)
  const ctx = canvas.getContext('2d')!
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  texture.anisotropy = 8

  // Progress: fully shown lines, plus how many chars of the current command are typed.
  let lineIndex = 0
  let typed = 0
  let cursorOn = true
  let timer = 0

  const draw = () => {
    ctx.fillStyle = '#0b0e16'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    // Title bar with window controls
    ctx.fillStyle = '#161b27'
    ctx.fillRect(0, 0, canvas.width, 30)
    ;['#ff5f57', '#febc2e', '#28c840'].forEach((c, i) => {
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.arc(18 + i * 18, 15, 5, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.fillStyle = 'rgba(255,255,255,0.45)'
    ctx.font = `500 14px "JetBrains Mono", ui-monospace, monospace`
    ctx.fillText('zsh — portfolio', 80, 20)

    ctx.font = `500 ${FONT_SIZE}px "JetBrains Mono", ui-monospace, monospace`
    let y = TOP
    let cursorX = LEFT
    let cursorY = TOP
    const drawPrompt = (text: string) => {
      ctx.fillStyle = PROMPT_COLOR
      ctx.fillText(PROMPT, LEFT, y)
      const px = LEFT + ctx.measureText(PROMPT).width
      ctx.fillStyle = '#ffffff'
      ctx.fillText(text, px, y)
      cursorX = px + ctx.measureText(text).width
      cursorY = y
    }

    for (let i = 0; i < lineIndex && i < TERMINAL_SCRIPT.length; i++) {
      const line = TERMINAL_SCRIPT[i]
      if (line.prompt) drawPrompt(line.text)
      else {
        ctx.fillStyle = line.color
        ctx.fillText(line.text, LEFT, y)
      }
      y += LINE_HEIGHT
    }
    const current = TERMINAL_SCRIPT[lineIndex]
    if (current?.prompt) drawPrompt(current.text.slice(0, typed))
    else if (!current) drawPrompt('')
    else {
      cursorX = LEFT
      cursorY = y
    }

    if (cursorOn) {
      ctx.fillStyle = '#e6e6f0'
      ctx.fillRect(cursorX + 2, cursorY - FONT_SIZE + 4, 10, FONT_SIZE)
    }
    texture.needsUpdate = true
  }

  const step = () => {
    const current = TERMINAL_SCRIPT[lineIndex]
    let delay: number
    if (!current) {
      // The finished script has already been held for LOOP_PAUSE_MS: clear and restart.
      lineIndex = 0
      typed = 0
      draw()
      timer = window.setTimeout(step, 800)
      return
    }
    if (current.prompt && typed < current.text.length) {
      typed++
      delay = TYPE_MS + Math.random() * 40
    } else {
      lineIndex++
      typed = 0
      const next = TERMINAL_SCRIPT[lineIndex]
      delay = next && !next.prompt ? OUTPUT_PAUSE_MS : LINE_PAUSE_MS
      if (!next) delay = LOOP_PAUSE_MS
    }
    draw()
    timer = window.setTimeout(step, delay)
  }

  const blink = window.setInterval(() => {
    cursorOn = !cursorOn
    draw()
  }, CURSOR_BLINK_MS)

  draw()
  timer = window.setTimeout(step, 800)
  document.fonts?.load(`500 ${FONT_SIZE}px "JetBrains Mono"`).then(draw)

  return {
    texture,
    dispose: () => {
      window.clearTimeout(timer)
      window.clearInterval(blink)
      texture.dispose()
    },
  }
}
