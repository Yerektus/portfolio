// Everything that needs three.js lives here, so the text version (phones,
// no WebGL) never downloads the 3D engine or the models.
import { Suspense, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useProgress } from '@react-three/drei'
import { CAMERA_FOV, INTRO_START, Scene } from './scene/Scene'
import { useContent } from './i18n'

type Props = {
  focused: boolean
  onFocus: () => void
  onMiss: () => void
}

export default function Stage3D({ focused, onFocus, onMiss }: Props) {
  // Stable DOM container for the on-screen HTML (see Computer.tsx).
  const stageRef = useRef<HTMLDivElement>(null)
  return (
    <>
      <div className="stage" ref={stageRef}>
        <Canvas
          shadows
          dpr={[1, 2]}
          // stencil is used for the hover outline (see Computer.tsx)
          gl={{ stencil: true }}
          camera={{ fov: CAMERA_FOV, near: 0.01, far: 20, position: INTRO_START.toArray() }}
          onPointerMissed={onMiss}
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
    <div className={`loader ${!active && progress === 100 ? 'is-done' : ''}`} role="status">
      <span>
        {c.ui.loading} {Math.round(progress)}%
      </span>
      <span className="loader-bar">
        <span style={{ width: `${progress}%` }} />
      </span>
    </div>
  )
}
