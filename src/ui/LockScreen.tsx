import { useCallback, useEffect, useRef, useState } from 'react'
import { profile } from '../data/content'
import { useNow } from '../hooks/useNow'
import './LockScreen.css'

interface LockScreenProps {
  onUnlock: () => void
  /** 0–1 load progress of whatever sits behind the lock screen. Unlocking waits for 1. */
  progress?: number
  /** Short description of the current loading step. */
  status?: string
  buttonLabel?: string
  note?: string
}

const initials = profile.name
  .split(' ')
  .map((part) => part[0])
  .join('')

/** Minimal modern lock screen, blurred over the live 3D scene behind it. */
export default function LockScreen({
  onUnlock,
  progress = 1,
  status = '',
  buttonLabel = 'Click to enter',
  note = 'Best experienced on a desktop with a mouse.',
}: LockScreenProps) {
  const ready = progress >= 1
  const now = useNow()
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const unlockedRef = useRef(false)

  const unlock = useCallback(() => {
    if (unlockedRef.current || !ready) return
    unlockedRef.current = true
    setLeaving(true)
    onUnlock()
  }, [onUnlock, ready])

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
      className={`lock${leaving ? ' lock--leaving' : ''}${ready ? '' : ' lock--loading'}`}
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
        {ready ? (
          <button
            className="lock__button"
            autoFocus
            onClick={(e) => {
              e.stopPropagation()
              unlock()
            }}
          >
            {buttonLabel} <span aria-hidden="true">→</span>
          </button>
        ) : (
          <div
            className="lock__loading"
            role="progressbar"
            aria-label="Loading"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            aria-valuetext={status}
          >
            <div className="lock__bar">
              <span style={{ transform: `scaleX(${Math.max(progress, 0.04)})` }} />
            </div>
            <p className="lock__status">{status}</p>
          </div>
        )}
      </div>

      <p className="lock__note">{note}</p>
    </div>
  )
}
