import type { RefObject } from 'react'
import { Canvas } from '@react-three/fiber'
import CameraRig, { CAMERA_START } from './CameraRig'
import Effects from './Effects'
import Lighting from './Lighting'
import WallGlow from './WallGlow'
import Room from './objects/Room'
import Desk from './objects/Desk'
import DeskMat from './objects/DeskMat'
import Shelf from './objects/Shelf'
import MainMonitor from './objects/MainMonitor'
import SideMonitor from './objects/SideMonitor'
import ShelfKeyboard from './objects/ShelfKeyboard'
import MechanicalKeyboard from './objects/MechanicalKeyboard'
import type { View } from './view'

const BACKGROUND = '#05040c'
const FOV = 40

interface ExperienceProps {
  /** False while the lock screen is up: no orbit, hover or zoom. */
  interactive: boolean
  view: View
  onRequestView: (view: View) => void
  /** DOM layer above the canvas that hosts the monitor's live HTML screen. */
  screenLayer: RefObject<HTMLDivElement | null>
}

export default function Experience({ interactive, view, onRequestView, screenLayer }: ExperienceProps) {
  return (
    <Canvas
      className="scene-canvas"
      dpr={[1, 2]}
      camera={{ fov: FOV, near: 0.05, far: 30, position: CAMERA_START }}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      // Right-click on the monitor is a zoom trigger, so never show the browser menu over the scene.
      onContextMenu={(e) => e.preventDefault()}
    >
      <color attach="background" args={[BACKGROUND]} />
      <Lighting />
      <Room />
      <WallGlow />
      <Desk />
      <DeskMat />
      <Shelf />
      <MainMonitor
        interactive={interactive && view === 'room'}
        seated={interactive && view === 'screen'}
        onActivate={() => onRequestView('screen')}
        htmlLayer={screenLayer}
      />
      <SideMonitor />
      <ShelfKeyboard />
      <MechanicalKeyboard />
      <CameraRig enabled={interactive} view={view} />
      <Effects />
    </Canvas>
  )
}
