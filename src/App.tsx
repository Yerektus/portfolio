import { Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { Canvas } from '@react-three/fiber'
import { useProgress } from '@react-three/drei'
import { CAMERA_FOV, INTRO_START, Scene } from './scene/Scene'
import { sound } from './audio/sound'

export default function App() {
  const [focused, setFocused] = useState(false)
  const focus = useCallback(() => setFocused(true), [])
  // Stable DOM container for the on-screen HTML (see Computer.tsx).
  const stageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFocused(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // CRT powers on when we zoom in and off when we leave.
  const wasFocused = useRef(false)
  useEffect(() => {
    if (focused && !wasFocused.current) sound.play('crtOn', { volume: 0.7, channel: 'crt' })
    if (!focused && wasFocused.current) sound.play('crtOff', { volume: 0.7, channel: 'crt' })
    wasFocused.current = focused
  }, [focused])

  return (
    <>
      <div className="stage" ref={stageRef}>
      <Canvas
        shadows
        dpr={[1, 2]}
        // stencil is used for the hover outline (see Computer.tsx)
        gl={{ stencil: true }}
        camera={{ fov: CAMERA_FOV, near: 0.01, far: 20, position: INTRO_START.toArray() }}
        onPointerMissed={() => setFocused(false)}
      >
        <Suspense fallback={null}>
          <Scene focused={focused} onFocus={focus} portal={stageRef} />
        </Suspense>
      </Canvas>
      </div>

      <div className={`overlay ${focused ? 'is-focused' : ''}`}>
        <SoundToggle />
        {focused && (
          <button className="back" onClick={() => setFocused(false)} aria-label="Back (Esc)" title="Back (Esc)">
            <svg className="back-icon" width="18" height="18" viewBox="0 0 18 18" aria-hidden>
              <path
                d="M11 4 6 9l5 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="back-label">Back</span>
          </button>
        )}
      </div>

      <Loader />
    </>
  )
}

function SoundToggle() {
  const muted = useSyncExternalStore(
    (cb) => sound.subscribe(cb),
    () => sound.muted,
  )
  return (
    <button
      className="sound-toggle"
      onClick={() => sound.setMuted(!muted)}
      aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
      aria-pressed={!muted}
      title={muted ? 'Sound off' : 'Sound on'}
    >
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
        <path d="M2 6.5h3l4-3.5v12l-4-3.5H2z" fill="currentColor" />
        {muted ? (
          <path d="M12 6.5l4 5m0-5l-4 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        ) : (
          <path
            d="M11.5 6.2a3.6 3.6 0 0 1 0 5.6M13.6 4.2a6.4 6.4 0 0 1 0 9.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        )}
      </svg>
    </button>
  )
}

function Loader() {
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
      <span>Loading {Math.round(progress)}%</span>
      <span className="loader-bar">
        <span style={{ width: `${progress}%` }} />
      </span>
    </div>
  )
}
