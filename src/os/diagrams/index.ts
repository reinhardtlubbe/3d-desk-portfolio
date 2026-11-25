import type { ComponentType } from 'react'
import type { DiagramId } from '../../data/content'
import PimArchitectureDiagram from './PimArchitectureDiagram'
import PimFlowDiagram from './PimFlowDiagram'

/** Diagrams referenced by id from content.ts (keeps the data file free of JSX). */
export const DIAGRAMS: Record<DiagramId, ComponentType> = {
  'pim-flow': PimFlowDiagram,
  'pim-architecture': PimArchitectureDiagram,
}
