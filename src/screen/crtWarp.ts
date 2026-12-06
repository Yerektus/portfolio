// CRT raster warp, shared by the SVG filter (visuals) and the click remapper.
//
// public/crt-warp.png was generated offline from the Apple II model:
//  1. rays were cast from the zoomed-in camera through the screen plane to find
//     the exact outline of the tube opening left by the bezel;
//  2. a Coons patch maps the UI rectangle (WARP.source) onto that outline, so
//     the picture fills the whole tube and lines near the edges follow its
//     curvature while the centre stays straight;
//  3. the inverse map (output pixel -> source pixel) is stored at half
//     resolution: R/G = offset · 255/scale + 127.5, B = tube mask.

export const WARP = {
  url: '/crt-warp.png',
  /** Size of the HTML plane in css px. */
  plane: { width: 840, height: 640 },
  /** Where the UI is laid out inside the plane (before warping). */
  source: { x: 19.99, y: 13.75, width: 800.13, height: 609.35 },
  /** feDisplacementMap scale: offsets span ±scale/2 px. */
  scale: 75,
}

export type WarpSampler = (x: number, y: number) => { dx: number; dy: number } | null

let samplerPromise: Promise<WarpSampler> | null = null

/** Loads the map once and returns a bilinear sampler in plane px. */
export function loadWarpSampler(): Promise<WarpSampler> {
  samplerPromise ??= new Promise((resolve, reject) => {
    const img = new Image()
    img.onload = () => {
      const w = img.naturalWidth
      const h = img.naturalHeight
      const canvas = document.createElement('canvas')
      canvas.width = w
      canvas.height = h
      const ctx = canvas.getContext('2d', { willReadFrequently: true })
      if (!ctx) return reject(new Error('2d context unavailable'))
      ctx.drawImage(img, 0, 0)
      const data = ctx.getImageData(0, 0, w, h).data
      const sx = w / WARP.plane.width
      const sy = h / WARP.plane.height
      const at = (i: number, j: number, c: number) =>
        data[(Math.min(h - 1, Math.max(0, j)) * w + Math.min(w - 1, Math.max(0, i))) * 4 + c]

      resolve((x, y) => {
        // map pixel centres sit at plane px (2i+1, 2j+1)
        const fx = x * sx - 0.5
        const fy = y * sy - 0.5
        const i = Math.floor(fx)
        const j = Math.floor(fy)
        const tx = fx - i
        const ty = fy - j
        const lerp = (c: number) =>
          (at(i, j, c) * (1 - tx) + at(i + 1, j, c) * tx) * (1 - ty) +
          (at(i, j + 1, c) * (1 - tx) + at(i + 1, j + 1, c) * tx) * ty
        if (lerp(2) < 128) return null // outside the tube
        return {
          dx: ((lerp(0) - 127.5) / 255) * WARP.scale,
          dy: ((lerp(1) - 127.5) / 255) * WARP.scale,
        }
      })
    }
    img.onerror = reject
    img.src = WARP.url
  })
  return samplerPromise
}
