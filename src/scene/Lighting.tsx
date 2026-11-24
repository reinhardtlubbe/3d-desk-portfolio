/**
 * Scene lights. Kept to 4 real-time lights with no shadows for performance;
 * most of the "glow" comes from WallGlow sprites, emissive screens and bloom.
 * Intensities use three.js physical units (point light = candela, decay 2), so small
 * changes matter. Positions are world metres (see layout.ts for the coordinate system).
 */

export const AMBIENT = { color: '#2a2660', intensity: 0.55 }

/** Cool blue/violet light behind the monitors, washing the wall and shelf edge. */
export const BACKLIGHT = { color: '#5b4dff', intensity: 1.6, position: [0.1, 0.62, -0.2] as const }

/** Magenta/purple fill on the left side of the wall. */
export const LEFT_FILL = { color: '#9b3cff', intensity: 0.9, position: [-0.95, 0.45, -0.15] as const }

/** Warm orange accent where the lamp will stand (Phase 4 adds the lamp model). */
export const WARM_ACCENT = { color: '#ff8a3d', intensity: 0.9, position: [-0.78, 0.28, -0.12] as const }

/** Soft cool key light from above-front so the desk mat and keyboard are readable. */
export const TOP_KEY = { color: '#8f98ff', intensity: 0.5, position: [0.4, 2.2, 1.6] as const }

export default function Lighting() {
  return (
    <>
      <ambientLight color={AMBIENT.color} intensity={AMBIENT.intensity} />
      <pointLight color={BACKLIGHT.color} intensity={BACKLIGHT.intensity} position={BACKLIGHT.position} />
      <pointLight color={LEFT_FILL.color} intensity={LEFT_FILL.intensity} position={LEFT_FILL.position} />
      <pointLight color={WARM_ACCENT.color} intensity={WARM_ACCENT.intensity} position={WARM_ACCENT.position} />
      <directionalLight color={TOP_KEY.color} intensity={TOP_KEY.intensity} position={TOP_KEY.position} />
    </>
  )
}
