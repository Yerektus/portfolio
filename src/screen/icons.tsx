// 1-bit, 32x32 desktop icons drawn in the spirit of the early Finder.
// All original artwork — no system icons are copied.

type IconProps = { kind: IconKind; size?: number }
export type IconKind = 'disk' | 'folder' | 'doc' | 'person' | 'mail' | 'tools' | 'globe' | 'trash' | 'note'

const S = { fill: '#fff', stroke: '#000', strokeWidth: 1, shapeRendering: 'crispEdges' as const }

function Page({ children }: { children?: React.ReactNode }) {
  return (
    <>
      <path d="M6.5 1.5h14l6 6v23h-20z" {...S} />
      <path d="M20.5 1.5v6h6" {...S} fill="none" />
      {children}
    </>
  )
}

export function Icon({ kind, size = 32 }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="icon-svg">
      {kind === 'disk' && (
        <>
          <rect x="1.5" y="11.5" width="29" height="11" {...S} />
          <path d="M1.5 19.5h29" {...S} />
          <rect x="4" y="15" width="10" height="2" fill="#000" />
          <rect x="25" y="20.5" width="3" height="1" fill="#000" />
        </>
      )}
      {kind === 'folder' && (
        <>
          <path d="M1.5 7.5h10l2 3h17v17h-29z" {...S} />
          <path d="M1.5 10.5h12" {...S} fill="none" />
        </>
      )}
      {kind === 'doc' && (
        <Page>
          <path d="M9 12h14M9 15h14M9 18h14M9 21h10M9 24h12" stroke="#000" shapeRendering="crispEdges" />
        </Page>
      )}
      {kind === 'note' && (
        <Page>
          <path d="M9 13h14M9 16h14M9 19h8" stroke="#000" strokeDasharray="1 1" shapeRendering="crispEdges" />
        </Page>
      )}
      {kind === 'person' && (
        <Page>
          <rect x="13.5" y="10.5" width="6" height="6" {...S} />
          <path d="M10.5 25.5v-4l3-3h6l3 3v4z" {...S} />
          <rect x="15" y="13" width="1" height="1" fill="#000" />
          <rect x="17" y="13" width="1" height="1" fill="#000" />
        </Page>
      )}
      {kind === 'tools' && (
        <Page>
          <rect x="10.5" y="11.5" width="12" height="13" {...S} />
          <path d="M10.5 15.5h12" {...S} />
          <rect x="14.5" y="9.5" width="4" height="2" {...S} />
          <rect x="15" y="18" width="3" height="3" fill="#000" />
        </Page>
      )}
      {kind === 'mail' && (
        <>
          <rect x="2.5" y="8.5" width="27" height="17" {...S} />
          <path d="M2.5 8.5l13.5 10 13.5-10" {...S} fill="none" />
          <rect x="23" y="11" width="4" height="4" fill="#000" />
        </>
      )}
      {kind === 'globe' && (
        <Page>
          <circle cx="16.5" cy="18" r="6.5" fill="#fff" stroke="#000" />
          <ellipse cx="16.5" cy="18" rx="2.5" ry="6.5" fill="none" stroke="#000" />
          <path d="M10 18h13" stroke="#000" />
        </Page>
      )}
      {kind === 'trash' && (
        <>
          <rect x="7.5" y="5.5" width="17" height="3" {...S} />
          <rect x="13.5" y="3.5" width="5" height="2" {...S} />
          <path d="M8.5 8.5h15l-1 21h-13z" {...S} />
          <path d="M12.5 11v16M16 11v16M19.5 11v16" stroke="#000" shapeRendering="crispEdges" />
        </>
      )}
    </svg>
  )
}

/**
 * Startup picture: a smiling Apple II-style monitor on its wedge keyboard.
 * Original 1-bit drawing on a 32×28 pixel grid.
 */
export function HappyComputer({ scale = 3 }: { scale?: number }) {
  const px = { shapeRendering: 'crispEdges' as const }
  return (
    <svg width={32 * scale} height={28 * scale} viewBox="0 0 32 28" aria-hidden>
      {/* monitor */}
      <rect x="4.5" y="0.5" width="23" height="17" fill="#fff" stroke="#000" {...px} />
      <rect x="7.5" y="2.5" width="17" height="12" fill="#fff" stroke="#000" {...px} />
      {/* face */}
      <rect x="12" y="5" width="1" height="3" fill="#000" />
      <rect x="19" y="5" width="1" height="3" fill="#000" />
      <path d="M12 10h1v1h6v-1h1v1h-1v1h-6v-1h-1z" fill="#000" />
      {/* power light */}
      <rect x="24" y="15.5" width="2" height="1" fill="#000" />
      {/* keyboard wedge */}
      <path d="M2.5 19.5h27l2 7h-31z" fill="#fff" stroke="#000" {...px} />
      <path d="M6 22h20M5 24h22" stroke="#000" strokeDasharray="1 1" {...px} />
    </svg>
  )
}

/** Small computer glyph used as the first menu-bar item. */
export function MenuGlyph() {
  return (
    <svg width="14" height="16" viewBox="0 0 14 16" aria-hidden>
      <path d="M1.5 0.5h11v12h-11z" fill="#fff" stroke="#000" shapeRendering="crispEdges" />
      <rect x="3.5" y="2.5" width="7" height="5" fill="#fff" stroke="#000" shapeRendering="crispEdges" />
      <rect x="2" y="13" width="10" height="2" fill="#000" />
      <rect x="8" y="10" width="3" height="1" fill="#000" />
    </svg>
  )
}
