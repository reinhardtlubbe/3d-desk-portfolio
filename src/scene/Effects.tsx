import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing'

/** Bloom picks up only pixels brighter than the threshold (screens, glow sprites). */
export const BLOOM = { intensity: 0.7, threshold: 0.75, smoothing: 0.3, radius: 0.7 }
export const VIGNETTE = { offset: 0.25, darkness: 0.75 }

export default function Effects() {
  return (
    <EffectComposer multisampling={4}>
      <Bloom
        mipmapBlur
        intensity={BLOOM.intensity}
        luminanceThreshold={BLOOM.threshold}
        luminanceSmoothing={BLOOM.smoothing}
        radius={BLOOM.radius}
      />
      <Vignette offset={VIGNETTE.offset} darkness={VIGNETTE.darkness} />
    </EffectComposer>
  )
}
