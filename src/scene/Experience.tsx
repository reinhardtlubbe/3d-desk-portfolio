import { Canvas } from '@react-three/fiber'
import CameraControls, { CAMERA_START } from './CameraControls'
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

const BACKGROUND = '#05040c'
const FOV = 40

interface ExperienceProps {
  /** Orbit is disabled while the lock screen is up. */
  interactive: boolean
}

export default function Experience({ interactive }: ExperienceProps) {
  return (
    <Canvas
      className="scene-canvas"
      dpr={[1, 2]}
      camera={{ fov: FOV, near: 0.05, far: 30, position: CAMERA_START }}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={[BACKGROUND]} />
      <Lighting />
      <Room />
      <WallGlow />
      <Desk />
      <DeskMat />
      <Shelf />
      <MainMonitor />
      <SideMonitor />
      <ShelfKeyboard />
      <MechanicalKeyboard />
      <CameraControls enabled={interactive} />
      <Effects />
    </Canvas>
  )
}
