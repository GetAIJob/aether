import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { heroExit, pointer } from '@/lib/pointer'
import { palette } from '@/lib/palette'

const STILL_T = 4.2

export function Crystal({ high, still, narrow }: { high: boolean; still: boolean; narrow: boolean }) {
  const scrollRef = useRef<THREE.Group>(null)
  const groupRef = useRef<THREE.Group>(null)
  const innerRef = useRef<THREE.Mesh>(null)
  const wireRef = useRef<THREE.Mesh>(null)
  const outerRef = useRef<THREE.Mesh>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const lightRef = useRef<THREE.PointLight>(null)
  // own clock: R3F resets elapsedTime when frameloop switches, this resumes without a jump
  const clock = useRef(0)
  const kindle = useRef(0)

  useFrame((state, delta) => {
    const group = groupRef.current!
    const core = coreRef.current!.material as THREE.MeshStandardMaterial
    clock.current += Math.min(delta, 0.05)
    const t = still ? STILL_T : clock.current
    const p = still ? 0 : heroExit.value

    state.camera.position.z = 5.2 + 1.2 * p
    scrollRef.current!.rotation.y = high ? 0.6 * p : 0

    if (still) {
      group.rotation.set(0.18, 0.62, 0)
    } else {
      group.rotation.y += (pointer.nx * 0.45 + t * 0.06 - group.rotation.y) * 0.04
      group.rotation.x += (-pointer.ny * 0.25 + Math.sin(t * 0.3) * 0.08 - group.rotation.x) * 0.04
    }
    innerRef.current!.rotation.set(t * 0.18, -t * 0.12, 0)
    wireRef.current!.rotation.set(-t * 0.07, 0, t * 0.05)
    ;(wireRef.current!.material as THREE.MeshBasicMaterial).opacity = 0.22 + Math.sin(t * 1.1) * 0.08
    outerRef.current!.rotation.set(-t * 0.03, t * 0.05, 0)

    kindle.current += (pointer.speed - kindle.current) * 0.08
    pointer.speed *= 0.92
    const dim = high ? 1 - 0.6 * p : 1
    const base = high ? 1.2 + Math.sin(t * 1.5) * 0.5 + Math.min(0.6, kindle.current * 1.5) : 0.6 + Math.sin(t * 1.5) * 0.15
    core.emissiveIntensity = still ? (high ? 1.4 : 0.6) : base * dim

    const light = lightRef.current!
    light.intensity = (high ? 1.4 : 0.9) * dim
    if (!still && high) {
      light.position.x += (pointer.nx * 2.2 - light.position.x) * 0.05
      light.position.y += (pointer.ny * 1.6 - light.position.y) * 0.05
    }
  })

  return (
    <group ref={scrollRef} position={[0, narrow ? -0.25 : 0, 0]}>
      <pointLight ref={lightRef} position={[0, 0, 2]} color={palette.amberSoft} />
      <group ref={groupRef}>
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.85, 1]} />
          <meshBasicMaterial color={palette.amber} wireframe transparent opacity={0.16} />
        </mesh>
        <mesh ref={wireRef}>
          <octahedronGeometry args={[1.2, 2]} />
          <meshBasicMaterial color={palette.amberSoft} wireframe transparent opacity={0.22} />
        </mesh>
        <mesh ref={innerRef}>
          <octahedronGeometry args={[0.95, 3]} />
          {high ? (
            <meshPhysicalMaterial color={palette.crystal} metalness={0.1} roughness={0.05} transmission={0.85} thickness={1.6} ior={1.45} clearcoat={1} clearcoatRoughness={0.05} attenuationColor={palette.amber} attenuationDistance={2.5} transparent opacity={0.9} />
          ) : (
            // no transmission pass on coarse pointers; see-through so the core still reads
            <meshPhysicalMaterial color={palette.crystal} metalness={0.1} roughness={0.15} clearcoat={1} clearcoatRoughness={0.05} emissive={palette.amber} emissiveIntensity={0.12} transparent opacity={0.3} depthWrite={false} />
          )}
        </mesh>
        <mesh ref={coreRef}>
          <sphereGeometry args={[0.42, 32, 32]} />
          <meshStandardMaterial color={high ? palette.crystal : palette.amber} emissive={palette.amber} emissiveIntensity={1.2} transparent opacity={high ? 0.85 : 0.45} />
        </mesh>
      </group>
    </group>
  )
}

interface DustProps { count: number; every: number; still: boolean; color?: string; size?: number }

export function DustField({ count, every, still, color = palette.amber, size = 0.018 }: DustProps) {
  const pointsRef = useRef<THREE.Points>(null)
  const frame = useRef(0)
  const clock = useRef(0)

  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speeds = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 4.5
      const phi = Math.acos(2 * Math.random() - 1)
      const theta = Math.random() * Math.PI * 2
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = r * Math.cos(phi)
      speeds[i] = 0.05 + Math.random() * 0.18
    }
    return { positions, speeds }
  }, [count])

  useFrame((_, delta) => {
    if (still || frame.current++ % every) return
    clock.current += Math.min(delta, 0.05) * every
    const t = clock.current
    const attr = pointsRef.current!.geometry.attributes.position
    const arr = attr.array as Float32Array
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += Math.sin(t * speeds[i] + i) * 0.0018 * every
      arr[i * 3] += Math.cos(t * speeds[i] * 0.7 + i) * 0.0012 * every
    }
    attr.needsUpdate = true
    pointsRef.current!.rotation.y = t * 0.012
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color={color} size={size} transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  )
}

export function LightBeam({ still }: { still: boolean }) {
  const ref = useRef<THREE.Mesh>(null)
  const clock = useRef(0)
  useFrame((_, delta) => {
    clock.current += Math.min(delta, 0.05)
    const mat = ref.current!.material as THREE.MeshBasicMaterial
    mat.opacity = still ? 0.05 : 0.04 + Math.sin(clock.current * 0.6) * 0.02
  })
  return (
    <mesh ref={ref} position={[0, 2.4, -1.5]} rotation={[Math.PI, 0, 0]}>
      <coneGeometry args={[2.2, 7, 32, 1, true]} />
      <meshBasicMaterial color={palette.amberSoft} transparent opacity={0.05} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} />
    </mesh>
  )
}
