import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { getApp, type AppId } from './apps'
import Dock from './Dock'
import MenuBar from './MenuBar'
import Window, { type WindowState } from './Window'
import { PAGES } from './pages'
import './Desktop.css'

/** Layout constants in desktop px. */
const MENU_BAR_HEIGHT = 30
const DOCK_CLEARANCE = 92
/** Each newly opened window is offset by this much so stacked windows stay visible. */
const CASCADE_STEP = { x: 28, y: 24 }
const CASCADE_SLOTS = 5
/** Keep at least this much of a dragged window on screen so it can always be grabbed back. */
const MIN_VISIBLE = 90

interface DesktopProps {
  /** Phone layout: windows always open full screen, no dragging, smaller dock. */
  compact?: boolean
  /** True while the visitor is using the desktop; moves keyboard focus to the dock. */
  active?: boolean
}

/**
 * The modern desktop OS shown on the main monitor and as the mobile fallback.
 * It fills its container, so the same component works pinned in 3D or full screen.
 */
export default function Desktop({ compact = false, active = true }: DesktopProps) {
  const rootRef = useRef<HTMLDivElement>(null)

  // Keyboard users land on the dock as soon as they sit down (preventScroll: the 3D-transformed
  // screen must never be scrolled into view by the browser).
  // Skipped on phones: touch users don't need it and it leaves a focus ring on the first icon.
  useEffect(() => {
    if (!active || compact) return
    const first = rootRef.current?.querySelector<HTMLElement>('.os-dock__app')
    first?.focus({ preventScroll: true })
  }, [active, compact])
  const [windows, setWindows] = useState<WindowState[]>([])
  const topZ = useRef(10)

  const bounds = () => ({
    w: rootRef.current?.offsetWidth ?? 1240,
    h: rootRef.current?.offsetHeight ?? 720,
  })

  const getPxScale = useCallback(() => {
    const el = rootRef.current
    if (!el || !el.offsetWidth) return 1
    return el.getBoundingClientRect().width / el.offsetWidth || 1
  }, [])

  const update = (id: AppId, patch: Partial<WindowState>) =>
    setWindows((prev) => prev.map((w) => (w.id === id ? { ...w, ...patch } : w)))

  const focus = (id: AppId) => {
    const win = windows.find((w) => w.id === id)
    if (win && win.z === topZ.current) return
    update(id, { z: ++topZ.current })
  }

  /** Opens an app, or brings it to the front (restoring it if minimised). */
  const open = (id: AppId) => {
    const z = ++topZ.current
    if (windows.some((w) => w.id === id)) {
      update(id, { z, minimized: false })
      return
    }
    // Centre in the free area, then cascade so successive windows do not cover each other exactly.
    const { w, h } = bounds()
    const size = getApp(id).size
    const slot = windows.length % CASCADE_SLOTS
    const usableH = h - MENU_BAR_HEIGHT - DOCK_CLEARANCE
    const x = Math.max(12, (w - size.w) / 2 + (slot - 2) * CASCADE_STEP.x)
    const y = Math.max(MENU_BAR_HEIGHT + 10, MENU_BAR_HEIGHT + (usableH - size.h) / 2 + (slot - 2) * CASCADE_STEP.y)
    setWindows((prev) => [...prev, { id, x, y, z, minimized: false, maximized: compact }])
  }

  const close = (id: AppId) => setWindows((prev) => prev.filter((w) => w.id !== id))

  const move = (id: AppId, x: number, y: number) => {
    const { w, h } = bounds()
    const size = getApp(id).size
    update(id, {
      x: Math.min(Math.max(x, MIN_VISIBLE - size.w), w - MIN_VISIBLE),
      y: Math.min(Math.max(y, MENU_BAR_HEIGHT), h - 50),
    })
  }

  const visible = windows.filter((w) => !w.minimized)
  const focused = visible.length ? visible.reduce((a, b) => (b.z > a.z ? b : a)) : undefined

  return (
    <div className={`os${compact ? ' is-compact' : ''}`} ref={rootRef}>
      <div className="os-wallpaper" aria-hidden="true" />
      <MenuBar activeLabel={focused ? getApp(focused.id).label : 'Desktop'} />

      <main className={`os-welcome${visible.length ? ' is-dimmed' : ''}`} aria-hidden={visible.length > 0}>
        <p className="os-welcome__hello">hello</p>
        <h1>I'm {profile.name.split(' ')[0]}.</h1>
        <p>
          {profile.title} · {compact ? 'Tap' : 'Open'} an app in the dock below to explore my CV.
        </p>
      </main>

      {windows.map((win) => {
        const Page = PAGES[win.id]
        return (
          <Window
            key={win.id}
            app={getApp(win.id)}
            win={win}
            active={win === focused}
            onFocus={() => focus(win.id)}
            onClose={() => close(win.id)}
            onMinimize={() => update(win.id, { minimized: true })}
            onToggleMaximize={() => !compact && update(win.id, { maximized: !win.maximized, z: ++topZ.current })}
            onMove={(x, y) => move(win.id, x, y)}
            getPxScale={getPxScale}
          >
            <Page onOpenApp={open} />
          </Window>
        )
      })}

      <Dock openApps={windows.map((w) => w.id)} onOpen={open} />
    </div>
  )
}
