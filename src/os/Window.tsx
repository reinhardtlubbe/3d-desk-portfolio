import { useEffect, useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from 'react'
import { SCROLL_REGION_ATTR } from '../hooks/useZoomGesture'
import type { AppDef, AppId } from './apps'
import AppIcon from './AppIcon'
import './Window.css'

export interface WindowState {
  id: AppId
  x: number
  y: number
  z: number
  minimized: boolean
  maximized: boolean
}

interface WindowProps {
  app: AppDef
  win: WindowState
  active: boolean
  onFocus: () => void
  onClose: () => void
  onMinimize: () => void
  onToggleMaximize: () => void
  onMove: (x: number, y: number) => void
  /**
   * Rendered size ÷ layout size of the desktop. On the 3D monitor the HTML is CSS-scaled,
   * so pointer deltas (screen px) are divided by this to get desktop px.
   */
  getPxScale: () => number
  children: ReactNode
}

interface DragState {
  pointerX: number
  pointerY: number
  originX: number
  originY: number
  scale: number
}

/** macOS-style window: draggable title bar, traffic-light controls, scrollable body. */
export default function Window({
  app,
  win,
  active,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  getPxScale,
  children,
}: WindowProps) {
  const drag = useRef<DragState | null>(null)
  const sectionRef = useRef<HTMLElement>(null)

  // Move keyboard focus into a window when it opens, so Tab continues inside it.
  useEffect(() => {
    sectionRef.current?.focus({ preventScroll: true })
  }, [])

  const startDrag = (e: ReactPointerEvent<HTMLElement>) => {
    if (win.maximized || e.button !== 0 || (e.target as Element).closest('button')) return
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { pointerX: e.clientX, pointerY: e.clientY, originX: win.x, originY: win.y, scale: getPxScale() }
  }

  const moveDrag = (e: ReactPointerEvent<HTMLElement>) => {
    const d = drag.current
    if (!d) return
    onMove(d.originX + (e.clientX - d.pointerX) / d.scale, d.originY + (e.clientY - d.pointerY) / d.scale)
  }

  const endDrag = () => {
    drag.current = null
  }

  const classes = ['os-window', active && 'is-active', win.maximized && 'is-maximized'].filter(Boolean).join(' ')
  const geometry = win.maximized ? {} : { left: win.x, top: win.y, width: app.size.w, height: app.size.h }

  return (
    <section
      ref={sectionRef}
      tabIndex={-1}
      className={classes}
      style={{ ...geometry, zIndex: win.z }}
      hidden={win.minimized}
      onPointerDown={onFocus}
      role="dialog"
      aria-label={app.label}
      // The whole window scrolls normally; wheel input here never stands the visitor up.
      {...{ [SCROLL_REGION_ATTR]: '' }}
    >
      <header
        className="os-window__titlebar"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={onToggleMaximize}
      >
        <div className="os-window__lights">
          <button className="os-light os-light--close" onClick={onClose} aria-label={`Close ${app.label}`} />
          <button className="os-light os-light--min" onClick={onMinimize} aria-label={`Minimise ${app.label}`} />
          <button
            className="os-light os-light--max"
            onClick={onToggleMaximize}
            aria-label={win.maximized ? `Restore ${app.label}` : `Maximise ${app.label}`}
          />
        </div>
        <h2 className="os-window__title">
          <span className="os-window__icon" style={{ background: app.gradient }}>
            <AppIcon name={app.icon} color={app.id === 'contact' ? '#3a3d4d' : '#fff'} />
          </span>
          {app.label}
        </h2>
      </header>
      <div className="os-window__body">{children}</div>
    </section>
  )
}
