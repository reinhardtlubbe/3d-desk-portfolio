import { useEffect, useState, type RefObject } from 'react'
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
import Lamp from './objects/Lamp'
import DeskClock from './objects/DeskClock'
import NeonSign from './objects/NeonSign'
import Tray from './objects/Tray'
import Printer from './objects/Printer'
import MonitorLightBar from './objects/MonitorLightBar'
import Poster from './objects/Poster'
import HeadphoneStand from './objects/HeadphoneStand'
import { POSTERS } from './layout'
import PlantModel from './models/PlantModel'
import ControllerModel from './models/ControllerModel'
import TrackpadModel from './models/TrackpadModel'
import WatchModel from './models/WatchModel'
import { tweenToMood, type Mood } from './moods'
import ReadySignal from './ReadySignal'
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
  /** Loading milestones: WebGL context created, then first frames rendered. */
  onCreated?: () => void
  onReady?: () => void
}

export default function Experience({
  interactive,
  view,
  onRequestView,
  screenLayer,
  onCreated,
  onReady,
}: ExperienceProps) {
  const [mood, setMood] = useState<Mood>('night')
  useEffect(() => tweenToMood(mood), [mood])

  return (
    <Canvas
      className="scene-canvas"
      dpr={[1, 2]}
      camera={{ fov: FOV, near: 0.05, far: 30, position: CAMERA_START }}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
      // Right-click on the monitor is a zoom trigger, so never show the browser menu over the scene.
      onContextMenu={(e) => e.preventDefault()}
      onCreated={() => onCreated?.()}
      role="img"
      aria-label="3D scene of a dark, softly lit desk with two monitors, a walnut shelf, a lamp, a clock and an Open to Work sign. The main monitor opens Reinhardt's CV desktop."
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
      <MonitorLightBar />
      <Lamp
        interactive={interactive && view === 'room'}
        onToggle={() => setMood((m) => (m === 'night' ? 'warm' : 'night'))}
      />
      <DeskClock />
      <NeonSign />
      <TrackpadModel />
      <ControllerModel />
      <WatchModel />
      <Tray />
      <Printer />
      {POSTERS.map((p) => (
        <Poster key={p.url} {...p} />
      ))}
      <HeadphoneStand />
      <PlantModel />
      <CameraRig enabled={interactive} view={view} />
      <Effects />
      {onReady && <ReadySignal onReady={onReady} />}
    </Canvas>
  )
}
