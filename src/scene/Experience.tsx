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
}

export default function Experience({ interactive, view, onRequestView }: ExperienceProps) {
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
      <MainMonitor interactive={interactive && view === 'room'} onActivate={() => onRequestView('screen')} />
      <SideMonitor />
      <ShelfKeyboard />
      <MechanicalKeyboard />
      <CameraRig enabled={interactive} view={view} onRequestView={onRequestView} />
      <Effects />
    </Canvas>
  )
}
