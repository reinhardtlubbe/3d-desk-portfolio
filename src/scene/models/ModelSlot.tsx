import { Component, Suspense, type ReactNode } from 'react'

interface ModelSlotProps {
  /** The real model (usually a <FittedModel>), which suspends while loading. */
  children: ReactNode
  /** Code-built stand-in shown while the model loads, or permanently if it fails to load. */
  fallback: ReactNode
}

class ModelErrorBoundary extends Component<ModelSlotProps, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: unknown) {
    console.warn('3D model failed to load; showing the built-in prop instead.', error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

/** Shows a downloaded model, falling back to the procedural prop so the scene never breaks. */
export default function ModelSlot({ children, fallback }: ModelSlotProps) {
  return (
    <ModelErrorBoundary fallback={fallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </ModelErrorBoundary>
  )
}
