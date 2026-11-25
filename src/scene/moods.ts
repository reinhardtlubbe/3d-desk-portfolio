import gsap from 'gsap'
import { prefersReducedMotion } from '../hooks/reducedMotion'

/**
 * Lighting moods toggled by clicking the lamp.
 * Every value here is blended between NIGHT and WARM by `moodBlend.t` (0 = night, 1 = warm),
 * so the room cross-fades instead of snapping. Intensities use three.js physical units.
 */
export type Mood = 'night' | 'warm'

export interface LightSetting {
  color: string
  intensity: number
}

export interface MoodPalette {
  ambient: LightSetting
  /** Behind the monitors, washing the wall. */
  backlight: LightSetting
  /** Left side of the wall. */
  leftFill: LightSetting
  /** The lamp's own point light. */
  lamp: LightSetting
  /** Soft key light from above-front. */
  topKey: LightSetting
  /** Wall glow sprites, same order as GLOWS in WallGlow.tsx. */
  glows: { color: string; opacity: number }[]
  /** Brightness multiplier of the lamp's glowing core (>1 blooms). */
  lampCore: number
}

export const NIGHT: MoodPalette = {
  ambient: { color: '#2a2660', intensity: 0.55 },
  backlight: { color: '#5b4dff', intensity: 1.6 },
  leftFill: { color: '#9b3cff', intensity: 0.9 },
  lamp: { color: '#ff8a3d', intensity: 0.9 },
  topKey: { color: '#8f98ff', intensity: 0.5 },
  glows: [
    { color: '#4a3dff', opacity: 0.9 },
    { color: '#8f7bff', opacity: 0.55 },
    { color: '#b23cff', opacity: 0.5 },
    { color: '#ff7a2e', opacity: 0.55 },
  ],
  lampCore: 2.2,
}

export const WARM: MoodPalette = {
  ambient: { color: '#3a2630', intensity: 0.6 },
  backlight: { color: '#ff6a3d', intensity: 1.3 },
  leftFill: { color: '#ff3d7a', intensity: 0.7 },
  lamp: { color: '#ffa04d', intensity: 2.4 },
  topKey: { color: '#ffc9a0', intensity: 0.45 },
  glows: [
    { color: '#ff5a2e', opacity: 0.75 },
    { color: '#ffa060', opacity: 0.45 },
    { color: '#ff3d8a', opacity: 0.45 },
    { color: '#ffb347', opacity: 0.85 },
  ],
  lampCore: 4,
}

export const MOOD_TWEEN_DURATION = prefersReducedMotion ? 0.2 : 1.2

/** Shared blend factor read every frame by mood-aware objects. 0 = NIGHT, 1 = WARM. */
export const moodBlend = { t: 0 }

export function tweenToMood(mood: Mood) {
  gsap.to(moodBlend, {
    t: mood === 'warm' ? 1 : 0,
    duration: MOOD_TWEEN_DURATION,
    ease: 'power2.inOut',
    overwrite: true,
  })
}

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
