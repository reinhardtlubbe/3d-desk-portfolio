export interface KeySpec {
  /** Centre position relative to the keyboard centre, in metres. */
  x: number
  z: number
  /** Width in key units (1u = one standard key). */
  w: number
  color: string
}

/**
 * Turns rows of key widths (in units) into positioned keys, centred on the origin.
 * Row 0 is the back row (furthest from the user, most negative z).
 */
export function buildKeys(
  rows: number[][],
  unit: number,
  colorFor: (row: number, index: number, width: number) => string,
): KeySpec[] {
  const keys: KeySpec[] = []
  const rowCount = rows.length
  rows.forEach((row, r) => {
    const total = row.reduce((sum, w) => sum + w, 0) * unit
    let cursor = -total / 2
    const z = (r - (rowCount - 1) / 2) * unit
    row.forEach((w, i) => {
      keys.push({ x: cursor + (w * unit) / 2, z, w, color: colorFor(r, i, w) })
      cursor += w * unit
    })
  })
  return keys
}

export const repeat = (n: number, w = 1) => Array.from({ length: n }, () => w)
