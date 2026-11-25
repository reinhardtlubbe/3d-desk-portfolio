import { RoundedBox } from '@react-three/drei'

const SIZE = { w: 0.074, h: 0.008, l: 0.155 }

interface PhoneProps {
  position?: [number, number, number]
  rotationY?: number
}

/** Smartphone lying face-up with a glossy dark screen. Position = bottom-centre. */
export default function Phone({ position = [0, 0, 0], rotationY = 0 }: PhoneProps) {
  return (
    <group position={position} rotation-y={rotationY}>
      <RoundedBox args={[SIZE.w, SIZE.h, SIZE.l]} radius={0.0035} smoothness={3} position={[0, SIZE.h / 2, 0]}>
        <meshStandardMaterial color="#1c1d22" metalness={0.6} roughness={0.3} />
      </RoundedBox>
      <mesh position={[0, SIZE.h + 0.0003, 0]} rotation-x={-Math.PI / 2}>
        <planeGeometry args={[SIZE.w - 0.006, SIZE.l - 0.008]} />
        <meshStandardMaterial color="#05060a" roughness={0.05} metalness={0.3} />
      </mesh>
    </group>
  )
}
