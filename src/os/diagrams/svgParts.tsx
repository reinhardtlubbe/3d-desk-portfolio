/**
 * Small SVG building blocks shared by the project diagrams, styled to match the OS windows:
 * translucent glass boxes, violet accents for data stores, pink for rejected data.
 * All coordinates are in the diagram's viewBox units (≈ px at the default window width).
 */

export const DIAGRAM_COLORS = {
  text: '#f6f4ff',
  muted: 'rgba(246, 244, 255, 0.6)',
  line: 'rgba(200, 190, 255, 0.6)',
  labelBg: '#2a2546',
}

const VARIANTS = {
  default: { fill: 'rgba(255, 255, 255, 0.05)', stroke: 'rgba(255, 255, 255, 0.2)' },
  data: { fill: 'rgba(124, 108, 255, 0.2)', stroke: '#8f7bff' },
  warn: { fill: 'rgba(255, 107, 139, 0.14)', stroke: '#ff6b8b' },
  accent: { fill: 'rgba(124, 108, 255, 0.28)', stroke: '#b3a8ff' },
  dashed: { fill: 'rgba(255, 255, 255, 0.02)', stroke: 'rgba(255, 255, 255, 0.28)' },
} as const

export type Variant = keyof typeof VARIANTS

const LINE_HEIGHT = 13
/** Nudges text down so 11px Inter sits optically centred on its line. */
const BASELINE = 4

/** Centred multi-line text. */
function Lines({ cx, cy, lines, size = 11, weight = 400, color = DIAGRAM_COLORS.text }: {
  cx: number
  cy: number
  lines: string[]
  size?: number
  weight?: number
  color?: string
}) {
  const top = cy - ((lines.length - 1) * LINE_HEIGHT) / 2 + BASELINE
  return (
    <text textAnchor="middle" fontSize={size} fontWeight={weight} fill={color}>
      {lines.map((line, i) => (
        <tspan key={line} x={cx} y={top + i * LINE_HEIGHT}>
          {line}
        </tspan>
      ))}
    </text>
  )
}

interface ShapeProps {
  x: number
  y: number
  w: number
  h: number
  lines: string[]
  variant?: Variant
}

/** Rounded process box. */
export function Box({ x, y, w, h, lines, variant = 'default' }: ShapeProps) {
  const v = VARIANTS[variant]
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        fill={v.fill}
        stroke={v.stroke}
        strokeDasharray={variant === 'dashed' ? '4 4' : undefined}
      />
      <Lines cx={x + w / 2} cy={y + h / 2} lines={lines} />
    </g>
  )
}

/** Data store drawn as a cylinder. */
export function Cylinder({ x, y, w, h, lines, variant = 'data' }: ShapeProps) {
  const v = VARIANTS[variant]
  const ry = 7
  return (
    <g>
      <path
        d={`M${x},${y + ry} L${x},${y + h - ry} A${w / 2},${ry} 0 0 0 ${x + w},${y + h - ry} L${x + w},${y + ry}`}
        fill={v.fill}
        stroke={v.stroke}
      />
      <ellipse cx={x + w / 2} cy={y + ry} rx={w / 2} ry={ry} fill={v.fill} stroke={v.stroke} />
      <Lines cx={x + w / 2} cy={y + h / 2 + ry / 2} lines={lines} />
    </g>
  )
}

/** Box with a bold title and muted detail lines, for architecture layers. */
export function Layer({ x, y, w, h, title, detail = [], variant = 'default' }: {
  x: number
  y: number
  w: number
  h: number
  title: string
  detail?: string[]
  variant?: Variant
}) {
  const v = VARIANTS[variant]
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={10}
        fill={v.fill}
        stroke={v.stroke}
        strokeDasharray={variant === 'dashed' ? '4 4' : undefined}
      />
      <text x={x + w / 2} y={y + 19} textAnchor="middle" fontSize={12} fontWeight={600} fill={DIAGRAM_COLORS.text}>
        {title}
      </text>
      {detail.map((line, i) => (
        <text
          key={line}
          x={x + w / 2}
          y={y + 35 + i * LINE_HEIGHT}
          textAnchor="middle"
          fontSize={10.5}
          fill={DIAGRAM_COLORS.muted}
        >
          {line}
        </text>
      ))}
    </g>
  )
}

/** Arrowhead marker. Each diagram needs its own id because ids are document-wide. */
export function ArrowMarker({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
        <path d="M0,0 L8,4 L0,8 z" fill={DIAGRAM_COLORS.line} />
      </marker>
    </defs>
  )
}

/** Connector along an SVG path, ending in the given arrow marker (omit for a plain line). */
export function Edge({ d, marker }: { d: string; marker?: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={DIAGRAM_COLORS.line}
      strokeWidth={1.3}
      markerEnd={marker ? `url(#${marker})` : undefined}
    />
  )
}

/** Small pill label sitting on a connector. */
export function EdgeLabel({ x, y, text }: { x: number; y: number; text: string }) {
  const w = text.length * 5.6 + 12
  return (
    <g>
      <rect x={x - w / 2} y={y - 8} width={w} height={16} rx={8} fill={DIAGRAM_COLORS.labelBg} />
      <text x={x} y={y + 3.5} textAnchor="middle" fontSize={10} fill={DIAGRAM_COLORS.text}>
        {text}
      </text>
    </g>
  )
}
