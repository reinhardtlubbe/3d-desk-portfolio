/**
 * Shared scene layout. Units are metres.
 * Origin = centre of the desk top surface. +x = right, +y = up, +z = toward the viewer.
 * The wall sits just behind the desk's back edge, so only the front of the scene is visible.
 * Tweak positions here; every object reads from these values.
 */

export const DESK = { width: 1.8, depth: 0.8, thickness: 0.04, legHeight: 0.74 }

/** Wall plane z: 2 cm behind the desk's back edge (desk spans z = -0.4 … +0.4). */
export const WALL_Z = -DESK.depth / 2 - 0.02
export const FLOOR_Y = -DESK.legHeight - DESK.thickness

/** Walnut monitor riser shelf. z is the shelf's centre; it spans z ± depth/2. */
export const SHELF = { x: 0, z: -0.255, width: 1.25, depth: 0.24, thickness: 0.03, legHeight: 0.11 }
export const SHELF_TOP_Y = SHELF.legHeight + SHELF.thickness
/** Front edge of the shelf; objects "under the shelf" sit just behind this z. */
export const SHELF_FRONT_Z = SHELF.z + SHELF.depth / 2

/** Monitor arm poles clamp to the very back of the desk, behind the shelf. */
export const ARM_POLE_Z = -0.39

/** Main 27" landscape monitor. x/y/z = centre of the screen panel; width/height = visible screen. */
export const MAIN_MONITOR = { x: 0.12, y: 0.47, z: -0.33, width: 0.62, height: 0.36 }

/**
 * Secondary portrait monitor on the left. rotationY (radians) turns it toward the seated user:
 * positive values swing its screen normal toward +x (the centre of the desk).
 */
export const SIDE_MONITOR = {
  // Sits right next to the main monitor (its left edge is at x ≈ -0.2), like the reference photo.
  x: -0.33,
  // Top edge level with the main monitor's top (0.47 + 0.36/2 = 0.65): y = 0.65 - height/2.
  y: 0.445,
  z: -0.31,
  width: 0.23,
  height: 0.41,
  rotationY: 0.3,
}

/** Felt desk mat, lying on the desk in front of the shelf. */
export const DESK_MAT = { x: 0.08, z: 0.13, width: 0.95, depth: 0.42, thickness: 0.004 }

export const MECH_KEYBOARD = { x: 0.1, z: 0.1 }
export const SHELF_KEYBOARD = { x: 0.12, z: -0.215 }

/** Props. x/z are positions on the desk (or shelf); rotationY in radians. */
export const LAMP = { x: -0.54, z: -0.22 } // on the shelf, left end
export const DESK_CLOCK = { x: -0.13, z: SHELF_FRONT_Z - 0.03 } // under the shelf
export const NEON_SIGN = { x: 0.16, z: SHELF_FRONT_Z - 0.035 } // under the shelf, right of the clock
export const MOUSE = { x: 0.4, z: 0.05, rotationY: -0.12 }
export const CONTROLLER = { x: 0.37, z: 0.24, rotationY: -0.35 }
export const WATCH = { x: -0.2, z: 0.2, rotationY: 0.95 }
export const TRAY = { x: -0.63, z: 0.2, rotationY: 0.12 }
export const PRINTER = { x: 0.77, z: -0.19 }

/**
 * Framed posters on the wall (images in /public). x/y = centre on the wall; each frame is sized
 * from its image within maxWidth/maxHeight. The second hangs further right and a little lower
 * than the first, so the pair looks casually hung rather than lined up.
 */
export const POSTERS = [
  { url: '/poster.png', x: 0.77, y: 0.57, maxWidth: 0.32, maxHeight: 0.42 },
  { url: '/poster_2.png', x: 1.13, y: 0.45, maxWidth: 0.3, maxHeight: 0.36 },
]

/** Headphones on a stand, on the shelf's right end (between the main monitor and the printer). */
export const HEADPHONES = { x: 0.53, z: -0.2 }

/** Potted plant on the desk itself, left of the shelf and the lamp. */
export const PLANT = { x: -0.77, z: -0.24 }
