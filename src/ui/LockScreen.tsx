import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { useNow } from '../hooks/useNow'
import './LockScreen.css'

interface LockScreenProps {
  onUnlock: () => void
}

const initials = profile.name
  .split(' ')
  .map((part) => part[0])
  .join('')

/** Minimal modern lock screen, blurred over the live 3D scene behind it. */
export default function LockScreen({ onUnlock }: LockScreenProps) {
  const now = useNow()
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const unlockedRef = useRef(false)

  const unlock = useCallback(() => {
    if (unlockedRef.current) return
    unlockedRef.current = true
    setLeaving(true)
    onUnlock()
  }, [onUnlock])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') unlock()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [unlock])

  if (gone) return null

  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
  const date = now.toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div
      className={`lock${leaving ? ' lock--leaving' : ''}`}
      onClick={unlock}
      onTransitionEnd={(e) => {
        if (leaving && e.target === e.currentTarget && e.propertyName === 'opacity') setGone(true)
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Lock screen"
    >
      <div className="lock__clock">
        <p className="lock__date">{date}</p>
        <p className="lock__time">
          <time dateTime={now.toISOString()}>{time}</time>
        </p>
      </div>

      <div className="lock__user">
        <div className="lock__avatar" aria-hidden="true">
          {initials}
        </div>
        <h1 className="lock__name">{profile.name}</h1>
        <p className="lock__title">{profile.title}</p>
        <button
          className="lock__button"
          autoFocus
          onClick={(e) => {
            e.stopPropagation()
            unlock()
          }}
        >
          Click to enter <span aria-hidden="true">→</span>
        </button>
      </div>

      <p className="lock__note">Best experienced on a desktop with a mouse.</p>
    </div>
  )
}
