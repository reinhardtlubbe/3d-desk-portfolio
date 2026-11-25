import { ArrowMarker, Box, Cylinder, Edge, EdgeLabel } from './svgParts'

const M = 'pim-flow-arrow'
/** Row 1 process boxes: width, height, and left edges (22-unit gaps hold the arrows). */
const W = 104
const H = 48
const X = [10, 136, 262, 388, 514]
const ROW1 = 10
const ROW2 = 118
const ROW3 = 222

/**
 * PIM Analytics application flow (from the project README):
 * file → inspect → detect → mapping → validate, then accepted rows go to SQLite,
 * rejected rows to quarantine, and every run to the history/audit log.
 */
export default function PimFlowDiagram() {
  return (
    <svg viewBox="0 0 640 276" role="img" aria-labelledby="pim-flow-title">
      <title id="pim-flow-title">
        PIM Analytics application flow: a CSV or XLSX file is inspected, its layout and supplier detected, a
        column mapping confirmed, and rows validated and normalised. Accepted rows are stored as SQLite media
        records, which feed results and exports and historical metrics for budget scenarios. Invalid or
        exact-duplicate rows go to quarantine, and every run is recorded in the run history and audit log.
      </title>
      <ArrowMarker id={M} />

      {/* Row 1: ingestion steps */}
      <Box x={X[0]} y={ROW1} w={W} h={H} lines={['CSV or XLSX']} />
      <Box x={X[1]} y={ROW1} w={W} h={H} lines={['Inspect file']} />
      <Box x={X[2]} y={ROW1} w={W} h={H} lines={['Detect layout', '& supplier']} />
      <Box x={X[3]} y={ROW1} w={W} h={H} lines={['Suggest &', 'confirm mapping']} />
      <Box x={X[4]} y={ROW1} w={W} h={H} lines={['Validate &', 'normalise rows']} />
      {X.slice(0, 4).map((x) => (
        <Edge key={x} d={`M${x + W},${ROW1 + H / 2} H${x + W + 20}`} marker={M} />
      ))}

      {/* Validate → accepted records */}
      <Edge d={`M566,${ROW1 + H} V${ROW2 - 2}`} marker={M} />
      <EdgeLabel x={566} y={88} text="accepted" />

      {/* Validate → quarantine and run log, via a shared bus */}
      <Edge d={`M530,${ROW1 + H} V88 H86 V${ROW2 - 2}`} marker={M} />
      <Edge d={`M262,88 V${ROW2 - 2}`} marker={M} />
      <EdgeLabel x={262} y={103} text="invalid or exact duplicate" />
      <EdgeLabel x={86} y={103} text="every run" />

      {/* Row 2: data stores */}
      <Cylinder x={24} y={ROW2} w={124} h={62} lines={['Run history', '& audit log']} />
      <Cylinder x={200} y={ROW2} w={124} h={62} lines={['Quarantine']} variant="warn" />
      <Cylinder x={504} y={ROW2} w={124} h={62} lines={['SQLite media', 'records']} />

      {/* Row 3: outputs */}
      <Edge d={`M566,${ROW2 + 62} V${ROW3 - 2}`} marker={M} />
      <Edge d={`M528,${ROW2 + 62} V202 H250 V${ROW3 - 2}`} marker={M} />
      <Box x={504} y={ROW3} w={124} h={H} lines={['Historical', 'metrics']} />
      <Edge d={`M504,${ROW3 + H / 2} H474`} marker={M} />
      <Box x={346} y={ROW3} w={124} h={H} lines={['Budget', 'scenarios']} variant="accent" />
      <Box x={188} y={ROW3} w={124} h={H} lines={['Results', '& exports']} />
    </svg>
  )
}
