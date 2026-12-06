// Everything that needs three.js lives here, so the text version (phones,
// no WebGL) never downloads the 3D engine or the models.
import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useProgress } from '@react-three/drei'
import { CAMERA_FOV, INTRO_START, Scene } from './scene/Scene'
import { useContent } from './i18n'
import { sound } from './audio/sound'

type Props = {
  focused: boolean
  onFocus: () => void
  onMiss: () => void
  /** WebGL context lost: the parent switches to the text version. */
  onFail: () => void
}

export default function Stage3D({ focused, onFocus, onMiss, onFail }: Props) {
  // Stable DOM container for the on-screen HTML (see Computer.tsx).
  const stageRef = useRef<HTMLDivElement>(null)
  // sounds are only needed (and downloaded) for the 3D view
  useEffect(() => sound.init(), [])
  // R3F disposes the renderer on unmount, which also fires 'webglcontextlost';
  // only a loss while the scene is still mounted is a real failure.
  const mounted = useRef(true)
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])
  return (
    <>
      <div className="stage" ref={stageRef}>
        <Canvas
          shadows="percentage"
          dpr={[1, 2]}
          // stencil is used for the hover outline (see Computer.tsx)
          gl={{ stencil: true }}
          camera={{ fov: CAMERA_FOV, near: 0.01, far: 20, position: INTRO_START.toArray() }}
          onPointerMissed={onMiss}
          onCreated={({ gl }) =>
            gl.domElement.addEventListener(
              'webglcontextlost',
              () => {
                if (mounted.current) onFail()
              },
              { once: true },
            )
          }
          aria-hidden
        >
          <Suspense fallback={null}>
            <Scene focused={focused} onFocus={onFocus} portal={stageRef} />
          </Suspense>
        </Canvas>
      </div>
      <Loader />
    </>
  )
}

function Loader() {
  const c = useContent()
  const { active, progress } = useProgress()
  const [gone, setGone] = useState(false)
  useEffect(() => {
    if (!active && progress === 100) {
      const t = setTimeout(() => setGone(true), 600)
      return () => clearTimeout(t)
    }
  }, [active, progress])
  if (gone) return null
  return (
    <div className={`loader ${!active && progress === 100 ? 'is-done' : ''}`}>
      <span aria-hidden>
        {c.ui.loading} {Math.round(progress)}%
      </span>
      <span
        className="loader-bar"
        role="progressbar"
        aria-label={c.ui.loading}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <span style={{ width: `${progress}%` }} />
      </span>
    </div>
  )
}
