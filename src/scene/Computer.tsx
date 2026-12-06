import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Html, useGLTF } from '@react-three/drei'
import { useThree, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { MacScreen, SCREEN_PX } from '../screen/MacScreen'
import { loadWarpSampler, type WarpSampler } from '../screen/crtWarp'
import { sound } from '../audio/sound'

const MODEL_URL = '/models/apple_ii.glb'

// Measured from the GLB (world units ≈ metres): the CRT glass ("screen_18")
// bulges from z 0.0059 at its edges to z 0.032 in the middle, facing +Z, and
// the bezel lip in front of it leaves an opening of ≈ 0.281 × 0.214 centred at
// (-0.0873, 0.2714) as seen by the zoomed-in camera (ray-cast, see crtWarp.ts).
// The UI plane sits just *behind* the glass and is larger than the opening;
// the warp filter fits the picture to the tube and the curved glass (with
// reflections) is drawn on top of it.
const PX = 0.00035 // world units per css px of the screen plane
export const SCREEN = {
  center: new THREE.Vector3(-0.0873, 0.27135, 0.0045),
  width: SCREEN_PX.width * PX,
}
export const SCREEN_HEIGHT = SCREEN_PX.height * PX
/** Visible tube opening, used to frame the camera when zoomed in. */
export const SCREEN_VIEW = { width: 803 * PX, height: 612.4 * PX }

// drei <Html transform>: 1 css px = distanceFactor / 400 world units.
const DISTANCE_FACTOR = (SCREEN.width / SCREEN_PX.width) * 400

const OUTLINE_COLOR = '#111111'
const OUTLINE_PX = 2.5 // css pixels

/*
 * Hover outline = silhouette only.
 * Every computer mesh stamps 1 into the stencil buffer wherever it covers the
 * screen (whatever the depth), then screen-space-inflated copies of the meshes
 * are drawn only where the stencil is NOT 1 — i.e. in a thin band just outside
 * the computer's outer silhouette, with no lines between its parts.
 */
const STAMP: Partial<THREE.Material> = {
  stencilWrite: true,
  stencilRef: 1,
  stencilFunc: THREE.AlwaysStencilFunc,
  stencilFail: THREE.ReplaceStencilOp,
  stencilZFail: THREE.ReplaceStencilOp,
  stencilZPass: THREE.ReplaceStencilOp,
}

function makeOutlineMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      color: { value: new THREE.Color(OUTLINE_COLOR) },
      thickness: { value: OUTLINE_PX },
      size: { value: new THREE.Vector2(1, 1) },
    },
    vertexShader: /* glsl */ `
      uniform float thickness; // in drawing-buffer pixels
      uniform vec2 size;       // drawing-buffer size
      void main() {
        vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec4 clipN = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
        float len = length(clipN.xy);
        if (len > 1e-5) clip.xy += clipN.xy / len * thickness / size * clip.w * 2.0;
        gl_Position = clip;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 color;
      void main() { gl_FragColor = vec4(color, 1.0); }
    `,
    side: THREE.DoubleSide,
    transparent: true, // draw after everything else
    depthTest: false,
    depthWrite: false,
    stencilWrite: true,
    stencilRef: 1,
    stencilFunc: THREE.NotEqualStencilFunc,
    stencilFail: THREE.KeepStencilOp,
    stencilZFail: THREE.KeepStencilOp,
    stencilZPass: THREE.KeepStencilOp,
  })
}

/**
 * Curved CRT glass drawn over the HTML screen. Output is premultiplied white
 * (reflections) plus a little black at grazing angles (tube curvature), so
 * the page behind the canvas shows through everywhere else.
 */
function makeGlassMaterial() {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE.OneFactor,
    blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vWorld;
      void main() {
        vec3 N = normalize(vNormal);
        vec3 V = normalize(cameraPosition - vWorld);
        if (dot(N, V) < 0.0) N = -N;
        float ndv = clamp(dot(N, V), 0.0, 1.0);
        vec3 R = reflect(-V, N);

        // broad soft reflection of a bright window above and to the left
        float window = smoothstep(0.12, 0.42, R.y) * smoothstep(0.85, 0.15, abs(R.x + 0.35));
        // small sharp highlight of the key light
        vec3 L = normalize(vec3(-0.45, 0.75, 0.55));
        float spec = pow(max(dot(R, L), 0.0), 160.0);
        // rim brightening at grazing angles
        float fres = pow(1.0 - ndv, 5.0);

        float glare = clamp(0.16 * window + 0.6 * spec + 0.5 * fres, 0.0, 0.85);
        // darken towards the curved edges of the tube
        float shade = smoothstep(0.985, 0.8, ndv) * 0.32;

        float alpha = clamp(glare + shade * (1.0 - glare), 0.0, 0.92);
        gl_FragColor = vec4(vec3(glare), alpha);
      }
    `,
  })
}

type Props = {
  focused: boolean
  onFocus: () => void
  // drei <Html> must get a container that exists before it mounts; otherwise it
  // re-creates its React root when R3F connects events and the screen stays blank.
  portal: RefObject<HTMLDivElement | null>
}

export function Computer({ focused, onFocus, portal }: Props) {
  const { scene } = useGLTF(MODEL_URL, false, false)
  const gl = useThree((s) => s.gl)
  const get = useThree((s) => s.get)
  const size = useThree((s) => s.size)
  const dpr = useThree((s) => s.viewport.dpr)
  const [meshHover, setMeshHover] = useState(false)
  const [screenHover, setScreenHover] = useState(false)
  const hovered = !focused && (meshHover || screenHover)

  const glassMaterial = useMemo(makeGlassMaterial, [])
  const outlineMaterial = useMemo(makeOutlineMaterial, [])

  // Materials: glass shader on the tube, stencil stamp on everything.
  const meshes = useMemo(() => {
    const list: THREE.Mesh[] = []
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh
      if (!mesh.isMesh || mesh.userData.outline) return
      mesh.castShadow = true
      mesh.receiveShadow = true
      if ((mesh.material as THREE.Material).name === 'monitor_screen_mat') {
        mesh.material = glassMaterial
        mesh.castShadow = false
        mesh.receiveShadow = false
        mesh.renderOrder = 10
      }
      Object.assign(mesh.material as THREE.Material, STAMP)
      list.push(mesh)
    })
    return list
  }, [scene, glassMaterial])

  // Inflated copies with smooth normals (so the band has no gaps at hard edges).
  // Built after the first frame so the model shows up without waiting on this.
  const [outlines, setOutlines] = useState<THREE.Mesh[]>([])
  useEffect(() => {
    let cancelled = false
    const id = window.setTimeout(() => {
      if (cancelled) return
      const made = meshes.map((mesh) => {
        const outline = new THREE.Mesh(toCreasedNormals(mesh.geometry, Math.PI), outlineMaterial)
        outline.userData.outline = true
        outline.renderOrder = 1000
        outline.visible = false
        outline.raycast = () => {}
        mesh.add(outline)
        return outline
      })
      setOutlines(made)
    }, 50)
    return () => {
      cancelled = true
      window.clearTimeout(id)
    }
  }, [meshes, outlineMaterial])
  useEffect(
    () => () =>
      outlines.forEach((o) => {
        o.removeFromParent()
        o.geometry.dispose()
      }),
    [outlines],
  )

  useEffect(() => {
    outlines.forEach((o) => (o.visible = hovered))
  }, [outlines, hovered])

  useEffect(() => {
    const buffer = gl.getDrawingBufferSize(new THREE.Vector2())
    outlineMaterial.uniforms.size.value.copy(buffer)
    outlineMaterial.uniforms.thickness.value = OUTLINE_PX * dpr
  }, [gl, size, dpr, outlineMaterial])

  // Click/hover remapping through the CRT warp: pointer -> point on the screen
  // plane -> the DOM spot that is drawn there -> back to client coordinates.
  const warp = useRef<WarpSampler | null>(null)
  useEffect(() => {
    loadWarpSampler().then((sampler) => (warp.current = sampler), () => {})
  }, [])
  const remap = useCallback(
    (clientX: number, clientY: number) => {
      const sampler = warp.current
      if (!sampler) return null
      const { camera, gl: renderer, raycaster } = get()
      const rect = renderer.domElement.getBoundingClientRect()
      const ndc = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1,
      )
      raycaster.setFromCamera(ndc, camera)
      const hit = raycaster.ray.intersectPlane(
        new THREE.Plane(new THREE.Vector3(0, 0, 1), -SCREEN.center.z),
        new THREE.Vector3(),
      )
      if (!hit) return null
      const px = (hit.x - SCREEN.center.x) / PX + SCREEN_PX.width / 2
      const py = (SCREEN.center.y - hit.y) / PX + SCREEN_PX.height / 2
      const o = sampler(px, py)
      if (!o) return null
      const src = new THREE.Vector3(
        SCREEN.center.x + (px + o.dx - SCREEN_PX.width / 2) * PX,
        SCREEN.center.y - (py + o.dy - SCREEN_PX.height / 2) * PX,
        SCREEN.center.z,
      ).project(camera)
      return {
        x: rect.left + ((src.x + 1) / 2) * rect.width,
        y: rect.top + ((1 - src.y) / 2) * rect.height,
      }
    },
    [get],
  )

  useEffect(() => {
    document.body.style.cursor = hovered ? 'pointer' : ''
    if (hovered) sound.play('hover', { volume: 0.5, detune: 0.04 })
  }, [hovered])
  useEffect(() => () => void (document.body.style.cursor = ''), [])

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    if (!focused) onFocus()
  }

  return (
    <group>
      <primitive
        object={scene}
        onClick={handleClick}
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          e.stopPropagation()
          setMeshHover(true)
        }}
        onPointerOut={() => setMeshHover(false)}
      />

      <Html
        transform
        occlude="blending"
        portal={portal as RefObject<HTMLElement>}
        position={SCREEN.center}
        distanceFactor={DISTANCE_FACTOR}
        zIndexRange={[10, 0]}
        className="screen-html"
      >
        <MacScreen active={focused} onActivate={onFocus} onHoverChange={setScreenHover} remap={remap} />
      </Html>
    </group>
  )
}

useGLTF.preload(MODEL_URL, false, false)
