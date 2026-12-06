import { useEffect, useRef, useState, type RefObject } from 'react'
import { useThree } from '@react-three/fiber'
import { CameraControls, CameraControlsImpl, ContactShadows, Environment, Lightformer, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { Computer, SCREEN, SCREEN_VIEW } from './Computer'
import { useReducedMotion } from '../useReducedMotion'

export const CAMERA_FOV = 35
const ACTION = CameraControlsImpl.ACTION

const OVERVIEW = {
  position: new THREE.Vector3(0.76, 0.52, 1.38),
  target: new THREE.Vector3(0.02, 0.15, 0),
}

/** Opening shot: the camera starts high above the desk and swoops down to OVERVIEW. */
export const INTRO_START = new THREE.Vector3(0.18, 2.3, 0.62)
const INTRO_DELAY = 350 // ms, lets the loader fade first
const INTRO_MS = 3200 // after this the normal camera limits apply again
const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Props = {
  focused: boolean
  onFocus: () => void
  portal: RefObject<HTMLDivElement | null>
}

export function Scene({ focused, onFocus, portal }: Props) {
  return (
    <>
      <color attach="background" args={['#efede9']} />
      <fog attach="fog" args={['#efede9', 2.4, 5]} />

      <ambientLight intensity={0.55} />
      <directionalLight
        position={[1.2, 2.2, 1.6]}
        intensity={1.8}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0004}
        shadow-camera-left={-1.6}
        shadow-camera-right={1.6}
        shadow-camera-top={1.6}
        shadow-camera-bottom={-1.6}
        shadow-camera-far={8}
      />

      <Environment resolution={256}>
        <Lightformer form="rect" intensity={2} position={[0, 3, 2]} scale={[4, 1, 1]} />
        <Lightformer form="rect" intensity={1} position={[-3, 1, 1]} scale={[2, 2, 1]} rotation-y={Math.PI / 2} />
        <Lightformer form="rect" intensity={0.6} color="#ffd9b0" position={[3, 1, -1]} scale={[2, 2, 1]} rotation-y={-Math.PI / 2} />
      </Environment>

      <Computer focused={focused} onFocus={onFocus} portal={portal} />
      <Desk />
      {/* sits a hair above the desk top so the desk itself is not captured */}
      <ContactShadows position={[0, 0.0015, 0]} opacity={0.6} scale={1.6} blur={2.2} far={0.5} color="#111" />

      <CameraRig focused={focused} />
    </>
  )
}

// Models are plain glTF (no Draco/meshopt), so the decoders are disabled
// (false, false): no WASM and no decoder download from a CDN.
// "Metal Office Desk" by Ulan Cabanilla, Poly Haven (CC0). 2 m wide; its top
// is at y = 0.7875, so it is lowered to put the top at y = 0 under the computer.
const DESK_URL = '/models/desk.glb'
const DESK_TOP = 0.7875

function Desk() {
  const { scene } = useGLTF(DESK_URL, false, false)
  useEffect(() => {
    scene.traverse((o) => {
      if ((o as THREE.Mesh).isMesh) {
        o.castShadow = true
        o.receiveShadow = true
      }
    })
  }, [scene])

  return (
    <group>
      <primitive object={scene} position={[0, -DESK_TOP, 0]} />
      {/* floor */}
      <mesh rotation-x={-Math.PI / 2} position={[0, -DESK_TOP, 0]} receiveShadow>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#d8d2c8" roughness={0.9} />
      </mesh>
      {/* wall */}
      <mesh position={[0, 0.6, -0.75]} receiveShadow>
        <planeGeometry args={[10, 4]} />
        <meshStandardMaterial color="#eeebe6" roughness={1} />
      </mesh>
    </group>
  )
}
useGLTF.preload(DESK_URL, false, false)

function CameraRig({ focused }: { focused: boolean }) {
  const controls = useRef<CameraControls>(null)
  const size = useThree((s) => s.size)
  const still = useReducedMotion()
  const [intro, setIntro] = useState(!reducedMotion)

  // Opening shot (runs once, before the focus effect below).
  useEffect(() => {
    const c = controls.current
    if (!c || !intro) return
    const { position: p, target: t } = OVERVIEW
    c.setLookAt(INTRO_START.x, INTRO_START.y, INTRO_START.z, t.x, t.y, t.z, false)
    const go = window.setTimeout(() => c.setLookAt(p.x, p.y, p.z, t.x, t.y, t.z, true), INTRO_DELAY)
    const done = window.setTimeout(() => setIntro(false), INTRO_DELAY + INTRO_MS)
    return () => {
      clearTimeout(go)
      clearTimeout(done)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const c = controls.current
    if (!c) return
    if (focused) {
      setIntro(false) // clicking during the opening shot cuts straight to the screen
      // Fit the screen (plus a little bezel) into the viewport.
      const vFov = THREE.MathUtils.degToRad(CAMERA_FOV)
      const aspect = size.width / size.height
      const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect)
      const pad = 1.14
      const dist = Math.max(
        (SCREEN_VIEW.height * pad) / 2 / Math.tan(vFov / 2),
        (SCREEN_VIEW.width * pad) / 2 / Math.tan(hFov / 2),
      )
      const t = SCREEN.center
      c.setLookAt(t.x, t.y, t.z + dist, t.x, t.y, t.z, !still)
    } else if (!intro) {
      const { position: p, target: t } = OVERVIEW
      c.setLookAt(p.x, p.y, p.z, t.x, t.y, t.z, !still)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focused, size.width, size.height])

  return (
    <CameraControls
      ref={controls}
      makeDefault
      enabled={!focused && !intro}
      // slow, cinematic easing for the opening shot
      smoothTime={intro ? 1.1 : 0.55}
      minDistance={0.15}
      maxDistance={intro ? 4 : 1.8}
      minPolarAngle={intro ? 0 : 0.75}
      maxPolarAngle={Math.PI / 2 + 0.05}
      minAzimuthAngle={-0.75}
      maxAzimuthAngle={0.75}
      // rotate + dolly only; no panning away from the desk
      mouseButtons={{ left: ACTION.ROTATE, middle: ACTION.DOLLY, right: ACTION.NONE, wheel: ACTION.DOLLY }}
      touches={{ one: ACTION.TOUCH_ROTATE, two: ACTION.TOUCH_DOLLY, three: ACTION.NONE }}
    />
  )
}
