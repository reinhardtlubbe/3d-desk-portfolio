import { useEffect, useState } from 'react'

/** Returns the current Date, re-rendering on each new second (visitor's local time). */
export function useNow(intervalMs = 1000): Date {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timer: number
    const tick = () => {
      setNow(new Date())
      // Align to the next interval boundary so the clock flips on the real second.
      timer = window.setTimeout(tick, intervalMs - (Date.now() % intervalMs))
    }
    timer = window.setTimeout(tick, intervalMs - (Date.now() % intervalMs))
    return () => window.clearTimeout(timer)
  }, [intervalMs])

  return now
}
