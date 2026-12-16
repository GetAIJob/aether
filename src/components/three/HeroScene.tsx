import { useEffect, useRef, useState } from 'react'
import { Canvas, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'
import { Crystal, DustField, LightBeam } from './Crystal'
import { useMediaQuery, usePrefersReducedMotion } from '@/lib/media'
import { useOnScreen } from '@/lib/visibility'
import { listenPointer } from '@/lib/pointer'
import { palette } from '@/lib/palette'

export type Tier = 'high' | 'low'

/** Decided once: fine pointer, more than 4 cores and a GPU with large textures. */
function pickTier(): Tier {
  if (import.meta.env.DEV) {
    const forced = new URLSearchParams(location.search).get('tier')
    if (forced === 'high' || forced === 'low') return forced
  }
  const gl = document.createElement('canvas').getContext('webgl2')
  const big = !!gl && gl.getParameter(gl.MAX_TEXTURE_SIZE) >= 8192
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return big && matchMedia('(pointer: fine)').matches && (navigator.hardwareConcurrency ?? 8) > 4 ? 'high' : 'low'
}

/** In demand mode: draw the still frame once more after effects have mounted. */
function StillFrame() {
  const invalidate = useThree((s) => s.invalidate)
  useEffect(() => invalidate(), [invalidate])
  return null
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null)
  const still = usePrefersReducedMotion()
  const narrow = useMediaQuery('(max-width: 767px)')
  const visible = useOnScreen(wrap)
  const [tier] = useState(pickTier)
  const [generation, setGeneration] = useState(0)
  const high = tier === 'high'

  useEffect(() => (still ? undefined : listenPointer()), [still])

  return (
    <div ref={wrap} className="relative h-full w-full">
      {/* low tier has no bloom: a CSS glow sits behind the transparent canvas */}
      {!high && <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 50%, rgba(212,165,116,0.34) 0%, rgba(212,165,116,0.10) 28%, transparent 55%)' }} />}
      <Canvas
        key={generation}
        style={{ position: 'relative' }}
        frameloop={still ? 'demand' : visible ? 'always' : 'never'}
        camera={{ position: [0, 0, 5.2], fov: 38 }}
        dpr={high ? [1, 1.75] : [1, 1.25]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => e.preventDefault())
          gl.domElement.addEventListener('webglcontextrestored', () => setGeneration((g) => g + 1))
        }}
      >
        {high && <color attach="background" args={[palette.bg]} />}
        <fog attach="fog" args={[palette.bg, 6, 14]} />

        <ambientLight intensity={0.25} />
        <directionalLight position={[3, 4, 2]} intensity={1.2} color={palette.crystal} />
        <pointLight position={[-2.5, -2, 2]} intensity={0.6} color={palette.amber} />
        <pointLight position={[0, 3, 0]} intensity={0.5} color={palette.crystal} />

        <Crystal high={high} still={still} narrow={narrow} />
        <DustField count={high ? 240 : 120} every={high ? 1 : 2} still={still} />
        {high && <DustField count={80} every={1} still={still} color={palette.amberSoft} size={0.03} />}
        <LightBeam still={still} />

        {/* static props only: never mutate postprocessing effects through refs */}
        {high && (
          <EffectComposer>
            <Bloom intensity={0.85} luminanceThreshold={0.18} luminanceSmoothing={0.85} mipmapBlur />
          </EffectComposer>
        )}
        {still && <StillFrame />}
      </Canvas>
      {/* edge vignette, canvas only */}
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, transparent 30%, rgba(10,9,8,0.55) 100%)' }} />
    </div>
  )
}
