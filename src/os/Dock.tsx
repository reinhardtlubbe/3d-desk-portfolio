import { APPS, type AppId } from './apps'
import AppIcon from './AppIcon'

interface DockProps {
  openApps: AppId[]
  onOpen: (id: AppId) => void
}

/** Glass dock with one icon per CV page. Hover lifts the icon and shows its label. */
export default function Dock({ openApps, onOpen }: DockProps) {
  return (
    <nav className="os-dock" aria-label="Applications">
      {APPS.map((app) => (
        <button key={app.id} className="os-dock__app" onClick={() => onOpen(app.id)} aria-label={app.label}>
          <span className="os-dock__label">{app.label}</span>
          <span className="os-dock__tile" style={{ background: app.gradient }}>
            <AppIcon name={app.icon} color={app.id === 'contact' ? '#3a3d4d' : '#fff'} />
          </span>
          <span className={`os-dock__dot${openApps.includes(app.id) ? ' is-open' : ''}`} />
        </button>
      ))}
    </nav>
  )
}
