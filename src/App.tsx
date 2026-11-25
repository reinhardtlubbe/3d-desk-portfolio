import { useIsMobile } from './hooks/useIsMobile'
import MobileApp from './MobileApp'
import Scene3DApp from './Scene3DApp'

/** Picks the full 3D experience on desktop, or the simplified 2D desktop on phones/tablets. */
export default function App() {
  const mobile = useIsMobile()
  return mobile ? <MobileApp /> : <Scene3DApp />
}
