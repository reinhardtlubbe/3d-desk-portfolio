import { useState } from 'react'
import Experience from './scene/Experience'
import LockScreen from './ui/LockScreen'

export default function App() {
  const [unlocked, setUnlocked] = useState(false)

  return (
    <>
      {/* The scene renders behind the lock screen so it is warm and visible through the blur. */}
      <Experience interactive={unlocked} />
      <LockScreen onUnlock={() => setUnlocked(true)} />
    </>
  )
}
