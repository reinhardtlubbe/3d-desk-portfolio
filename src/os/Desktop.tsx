import { useState } from 'react'
import { profile } from '../data/content'
import { APPS, type AppId } from './apps'
import Dock from './Dock'
import MenuBar from './MenuBar'
import './Desktop.css'

/**
 * The modern desktop OS shown on the main monitor (and, later, as the mobile fallback).
 * It fills its container, so the same component works pinned in 3D or full screen.
 * Phase 3 adds the draggable CV windows opened from the dock.
 */
export default function Desktop() {
  const [openApps, setOpenApps] = useState<AppId[]>([])
  const active = openApps[openApps.length - 1]
  const activeLabel = APPS.find((a) => a.id === active)?.label ?? 'Desktop'

  const open = (id: AppId) => setOpenApps((prev) => [...prev.filter((a) => a !== id), id])

  return (
    <div className="os">
      <div className="os-wallpaper" aria-hidden="true" />
      <MenuBar activeLabel={activeLabel} />

      <main className="os-welcome">
        <p className="os-welcome__hello">hello</p>
        <h1>I'm {profile.name.split(' ')[0]}.</h1>
        <p>
          {profile.title} · Open an app from the dock below to explore my CV.
        </p>
      </main>

      <Dock openApps={openApps} onOpen={open} />
    </div>
  )
}
