import { ArrowMarker, DIAGRAM_COLORS, Edge, Layer } from './svgParts'

const M = 'pim-arch-arrow'
/** Left stack spans x 0–500; the configuration column sits to its right. */
const STACK_W = 500
const SERVICES_Y = 128
const SERVICES_H = 120
const CHIP = { w: 150, h: 24, xs: [14, 175, 336], ys: [156, 184, 212] }

/** Service modules from the README; `focus` marks Reinhardt's database/data-processing areas. */
const SERVICES: { name: string; focus: boolean }[] = [
  { name: 'Auth', focus: false },
  { name: 'Ingestion', focus: true },
  { name: 'Mapping', focus: true },
  { name: 'Processing', focus: true },
  { name: 'Quarantine', focus: true },
  { name: 'Reporting', focus: true },
  { name: 'Forecasting', focus: false },
  { name: 'Reference data', focus: false },
  { name: 'Audit', focus: true },
]

/** PIM Analytics layered, fully on-device architecture (from the project README). */
export default function PimArchitectureDiagram() {
  return (
    <svg viewBox="0 0 640 404" role="img" aria-labelledby="pim-arch-title">
      <title id="pim-arch-title">
        PIM Analytics architecture: screens and components sit on navigation and state, which call the service
        layer (auth, ingestion, mapping, processing, quarantine, reporting, forecasting, reference data and
        audit). Services use the SQLite database layer and Expo platform adapters, configured by supplier, field
        and rule configuration. Everything runs on the device with no backend server. Highlighted: my focus
        areas, database and data processing.
      </title>
      <ArrowMarker id={M} />

      <Layer
        x={0}
        y={0}
        w={STACK_W}
        h={50}
        title="Screens & components"
        detail={['Upload · Mapping · Processing · Results · Budget · Admin']}
      />
      <Edge d="M250,50 V62" marker={M} />
      <Layer
        x={0}
        y={64}
        w={STACK_W}
        h={50}
        title="Navigation & state"
        detail={['Authenticated routing · Bottom tabs · Role gates · Session']}
      />
      <Edge d={`M250,114 V${SERVICES_Y - 2}`} marker={M} />

      {/* Service layer with its modules */}
      <rect
        x={0}
        y={SERVICES_Y}
        width={STACK_W}
        height={SERVICES_H}
        rx={10}
        fill="rgba(255, 255, 255, 0.05)"
        stroke="rgba(255, 255, 255, 0.2)"
      />
      <text x={250} y={SERVICES_Y + 19} textAnchor="middle" fontSize={12} fontWeight={600} fill={DIAGRAM_COLORS.text}>
        Services
      </text>
      {SERVICES.map((s, i) => {
        const x = CHIP.xs[i % 3]
        const y = CHIP.ys[Math.floor(i / 3)]
        return (
          <g key={s.name}>
            <rect
              x={x}
              y={y}
              width={CHIP.w}
              height={CHIP.h}
              rx={12}
              fill={s.focus ? 'rgba(124, 108, 255, 0.3)' : 'rgba(255, 255, 255, 0.06)'}
              stroke={s.focus ? '#b3a8ff' : 'rgba(255, 255, 255, 0.14)'}
            />
            <text x={x + CHIP.w / 2} y={y + 16} textAnchor="middle" fontSize={11} fill={DIAGRAM_COLORS.text}>
              {s.name}
            </text>
          </g>
        )
      })}

      {/* Configuration feeds the services */}
      <Layer
        x={520}
        y={SERVICES_Y}
        w={120}
        h={192}
        title="Configuration"
        detail={['Suppliers', 'Standard fields', 'Objective rules', 'Thresholds']}
      />
      <Edge d={`M520,${SERVICES_Y + 60} H${STACK_W + 4}`} marker={M} />

      {/* Persistence and device access */}
      <Edge d={`M120,${SERVICES_Y + SERVICES_H} V262`} marker={M} />
      <Edge d={`M380,${SERVICES_Y + SERVICES_H} V262`} marker={M} />
      <Layer
        x={0}
        y={264}
        w={240}
        h={56}
        title="Database"
        detail={['SQLite · 19 tables · migrations', 'serialised access · recovery']}
        variant="accent"
      />
      <Layer
        x={260}
        y={264}
        w={240}
        h={56}
        title="Platform adapters"
        detail={['FileSystem · SecureStore', 'Crypto · Picker · Sharing']}
      />

      <Edge d="M120,320 V334" marker={M} />
      <Edge d="M380,320 V334" marker={M} />
      <Layer
        x={0}
        y={336}
        w={640}
        h={36}
        title="On the device: SQLite file · document storage · SecureStore · no backend server"
        variant="dashed"
      />

      {/* Legend */}
      <rect x={0} y={386} width={14} height={14} rx={4} fill="rgba(124, 108, 255, 0.3)" stroke="#b3a8ff" />
      <text x={22} y={397} fontSize={10.5} fill={DIAGRAM_COLORS.muted}>
        My focus: database and data-processing services
      </text>
    </svg>
  )
}
