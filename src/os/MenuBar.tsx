import { useNow } from '../hooks/useNow'

interface MenuBarProps {
  /** Name of the focused app, shown bold like macOS. */
  activeLabel: string
}

/** Top menu bar: monogram, active app name, decorative menus, status icons and a live clock. */
export default function MenuBar({ activeLabel }: MenuBarProps) {
  const now = useNow()
  const date = now.toLocaleDateString([], { weekday: 'short', day: 'numeric', month: 'short' })
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })

  return (
    <header className="os-menubar">
      <div className="os-menubar__left">
        <span className="os-menubar__logo" aria-hidden="true">
          RL
        </span>
        <strong>{activeLabel}</strong>
        {['File', 'Edit', 'View', 'Window', 'Help'].map((m) => (
          <span key={m} className="os-menubar__item" aria-hidden="true">
            {m}
          </span>
        ))}
      </div>
      <div className="os-menubar__right">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" />
          <circle cx="12" cy="19.5" r="1" />
        </svg>
        <svg viewBox="0 0 28 24" aria-hidden="true">
          <rect x="2" y="7" width="21" height="10" rx="3" />
          <rect x="4.5" y="9.5" width="14" height="5" rx="1.5" className="fill" />
          <path d="M25.5 10.5v3" />
        </svg>
        <time dateTime={now.toISOString()}>
          {date}&nbsp;&nbsp;{time}
        </time>
      </div>
    </header>
  )
}
