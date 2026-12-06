import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import { LANGS, setLang, useContent, useLang } from '../i18n'
import { sound } from '../audio/sound'
import { WARP } from './crtWarp'
import { makeFS, SHORTCUTS, type FsNode } from './finder'
import { HappyComputer, Icon, MenuGlyph, type IconKind } from './icons'
import './mac.css'

export const SCREEN_PX = WARP.plane
/** The UI raster (what the warp bends onto the tube). */
const R = { width: WARP.source.width, height: WARP.source.height }
const MENU_H = 24
/** The Finder window: always open, can't be closed. */
const FINDER = 'hd'
const SHUTDOWN_FALLBACK_MS = 1500

const REMAPPED = '__crtRemapped'
const coarsePointer = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches
const reducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** SVG filter that bends the flat UI onto the curved tube (see crtWarp.ts). */
function WarpFilter() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden focusable="false">
      <filter id="crt-warp" x="0" y="0" width="1" height="1" colorInterpolationFilters="sRGB">
        <feImage
          href={WARP.url}
          x="0"
          y="0"
          width={WARP.plane.width}
          height={WARP.plane.height}
          preserveAspectRatio="none"
          result="warp-map"
        />
        <feDisplacementMap
          in="SourceGraphic"
          in2="warp-map"
          scale={WARP.scale}
          xChannelSelector="R"
          yChannelSelector="G"
          result="warped"
        />
        {/* blue channel of the map = tube shape */}
        <feColorMatrix
          in="warp-map"
          type="matrix"
          values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 0"
          result="tube"
        />
        <feComposite in="warped" in2="tube" operator="in" />
      </filter>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Windows                                                             */
/* ------------------------------------------------------------------ */

type Win = { id: string; x: number; y: number; w: number; h: number; z: number }

const FIXED: Record<string, Omit<Win, 'id' | 'z'>> = {
  hd: { x: 14, y: 36, w: 488, h: 228 },
  about: { x: 130, y: 166, w: 580, h: 420 },
}

function initialRect(id: string, node: FsNode, openCount: number): Omit<Win, 'id' | 'z'> {
  if (FIXED[id]) return FIXED[id]
  const w = node.kind === 'folder' ? 470 : 560
  const h = node.kind === 'folder' ? 190 : 420
  const k = openCount % 6
  return {
    x: Math.min(90 + k * 26, R.width - w - 12),
    y: Math.min(54 + k * 22, R.height - h - 12),
    w,
    h,
  }
}

/* ------------------------------------------------------------------ */
/* Boot sequence                                                       */
/* ------------------------------------------------------------------ */

type Phase = 'off' | 'black' | 'happy' | 'welcome' | 'desktop' | 'shutdown'
// ms after power-on at which each phase starts
const BOOT: [Phase, number][] = [
  ['black', 0],
  ['happy', 700],
  ['welcome', 2300],
  ['desktop', 3700],
]

/* ------------------------------------------------------------------ */

type Props = {
  active: boolean
  onActivate: () => void
  /** Pointer over the screen (the canvas can't see it, the DOM sits above it). */
  onHoverChange?: (hovered: boolean) => void
  /**
   * Maps a pointer position to where that spot of the *warped* picture really
   * is in the (unwarped) DOM, so clicks hit what the user sees.
   */
  remap?: (clientX: number, clientY: number) => { x: number; y: number } | null
}

export function MacScreen({ active, onActivate, onHoverChange, remap }: Props) {
  const c = useContent()
  const FS = makeFS(c)
  const fsRef = useRef(FS)
  fsRef.current = FS
  const [phase, setPhase] = useState<Phase>('off')
  const [wins, setWins] = useState<Win[]>([])
  const [selected, setSelected] = useState<string | null>(null)
  const zTop = useRef(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const hoverRef = useRef<Element | null>(null)
  const drag = useRef<{ id: string; px: number; py: number; x: number; y: number; s: number } | null>(null)

  const topId = wins.reduce<Win | null>((a, w) => (!a || w.z > a.z ? w : a), null)?.id
  const booted = phase === 'desktop'

  /* ---------- window management ---------- */

  const open = useCallback((id: string) => {
    const node = fsRef.current[id]
    if (!node) return
    zTop.current += 1
    const z = zTop.current
    setWins((ws) =>
      ws.some((w) => w.id === id)
        ? ws.map((w) => (w.id === id ? { ...w, z } : w))
        : [...ws, { id, z, ...initialRect(id, node, ws.length) }],
    )
    sound.play('click', { volume: 0.8, detune: 0.05 })
  }, [])

  const close = useCallback((id: string) => {
    if (id === FINDER) return // the Finder window stays open
    setWins((ws) => ws.filter((w) => w.id !== id))
    sound.play('click', { volume: 0.5, detune: 0.05 })
  }, [])

  const focusWin = useCallback((id: string) => {
    setWins((ws) => {
      const top = ws.reduce((m, w) => Math.max(m, w.z), 0)
      const me = ws.find((w) => w.id === id)
      if (!me || me.z === top) return ws
      zTop.current = top + 1
      return ws.map((w) => (w.id === id ? { ...w, z: top + 1 } : w))
    })
  }, [])

  const showDesktop = useCallback(() => {
    // move keyboard focus into the Finder once it is on screen
    window.setTimeout(() => {
      rootRef.current?.querySelector<HTMLElement>('[data-win="hd"] .icon')?.focus({ preventScroll: true })
    }, 50)
    setPhase('desktop')
    zTop.current = 2
    setWins([
      { id: 'hd', z: 1, ...FIXED.hd },
      { id: 'about', z: 2, ...FIXED.about },
    ])
  }, [])

  /* ---------- power: boots when zoomed in, shuts down when leaving ---------- */

  const timers = useRef<number[]>([])
  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }
  useEffect(() => clearTimers, [])

  const boot = useCallback(() => {
    clearTimers()
    if (reducedMotion) {
      sound.play('chime', { volume: 0.8, channel: 'chime' })
      return showDesktop()
    }
    timers.current = BOOT.map(([p, at]) =>
      window.setTimeout(() => {
        if (p === 'desktop') return showDesktop()
        setPhase(p)
        if (p === 'happy') sound.play('chime', { volume: 0.85, channel: 'chime' })
        if (p === 'welcome') sound.play('disk', { volume: 0.8, channel: 'disk' })
      }, at),
    )
  }, [showDesktop])

  const powerOff = useCallback(() => {
    clearTimers()
    setPhase('off')
    setWins([])
  }, [])

  const shutdown = useCallback(() => {
    clearTimers()
    sound.stop('chime')
    sound.stop('disk')
    setSelected(null)
    // The CRT collapses to a line, then a dot (CSS animation); the screen goes
    // dark when it ends. The timer is only a fallback (e.g. reduced motion).
    setPhase('shutdown')
    timers.current = [window.setTimeout(powerOff, reducedMotion ? 0 : SHUTDOWN_FALLBACK_MS)]
  }, [powerOff])

  const wasActive = useRef(false)
  useEffect(() => {
    if (active && !wasActive.current) boot()
    if (!active && wasActive.current) shutdown()
    wasActive.current = active
  }, [active, boot, shutdown])

  const skipBoot = () => {
    clearTimers()
    sound.stop('disk')
    showDesktop()
  }

  /* ---------- keyboard: 1–6 open the main items ---------- */

  useEffect(() => {
    if (!active || !booted) return
    const onKey = (e: KeyboardEvent) => {
      const n = Number(e.key)
      if (e.repeat || !(n >= 1 && n <= SHORTCUTS.length)) return
      sound.play('key', { volume: 0.7, detune: 0.06 })
      open(SHORTCUTS[n - 1])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, booted, open])

  /* ---------- pointer remapping through the CRT warp ---------- */

  const elementUnder = (clientX: number, clientY: number) => {
    const p = remap?.(clientX, clientY)
    if (!p) return null
    const el = document.elementFromPoint(p.x, p.y)
    return el && rootRef.current?.contains(el) ? { el, p } : null
  }

  const redispatch = (e: ReactMouseEvent, type: 'click' | 'dblclick') => {
    if (!active || (e.nativeEvent as unknown as Record<string, boolean>)[REMAPPED]) return
    const hit = elementUnder(e.clientX, e.clientY)
    if (!hit || hit.el === e.target) return
    e.stopPropagation()
    e.preventDefault()
    const ev = new MouseEvent(type, {
      bubbles: true,
      cancelable: true,
      view: window,
      detail: type === 'dblclick' ? 2 : 1,
      clientX: hit.p.x,
      clientY: hit.p.y,
    })
    ;(ev as unknown as Record<string, boolean>)[REMAPPED] = true
    hit.el.dispatchEvent(ev)
  }

  const scale = () => {
    const r = rootRef.current?.getBoundingClientRect()
    return r ? r.width / SCREEN_PX.width : 1
  }

  // Window focus + title-bar dragging (also remapped).
  const onPointerDownCapture = (e: ReactPointerEvent) => {
    if (!active || !booted || e.button !== 0) return
    const el = (elementUnder(e.clientX, e.clientY)?.el ?? e.target) as Element
    const winEl = el.closest<HTMLElement>('[data-win]')
    if (!winEl) return
    const id = winEl.dataset.win!
    focusWin(id)
    if (el.closest('[data-drag]') && !el.closest('.win-box')) {
      const w = wins.find((x) => x.id === id)
      if (!w) return
      drag.current = { id, px: e.clientX, py: e.clientY, x: w.x, y: w.y, s: scale() }
      rootRef.current?.setPointerCapture(e.pointerId)
      e.preventDefault()
    }
  }

  const onPointerMove = (e: ReactPointerEvent) => {
    const d = drag.current
    if (d) {
      const x = d.x + (e.clientX - d.px) / d.s
      const y = d.y + (e.clientY - d.py) / d.s
      setWins((ws) =>
        ws.map((w) =>
          w.id === d.id
            ? {
                ...w,
                x: Math.round(Math.min(Math.max(x, 60 - w.w), R.width - 60)),
                y: Math.round(Math.min(Math.max(y, MENU_H), R.height - 24)),
              }
            : w,
        ),
      )
      return
    }
    if (!active) return
    // hover highlight for links (native :hover would follow the unwarped DOM)
    const target = elementUnder(e.clientX, e.clientY)?.el.closest('a, .menu-lang button') ?? null
    if (target === hoverRef.current) return
    hoverRef.current?.classList.remove('is-hover')
    target?.classList.add('is-hover')
    hoverRef.current = target
    if (rootRef.current) rootRef.current.style.cursor = target ? 'pointer' : ''
  }

  const endDrag = () => {
    drag.current = null
  }

  /* ---------- icons ---------- */

  const iconProps = (key: string, nodeId: string) => ({
    selected: selected === key,
    onClick: (e: ReactMouseEvent) => {
      e.stopPropagation()
      setSelected(key)
      // touch, or Enter/Space on a focused icon (detail === 0): open right away
      if (coarsePointer || e.detail === 0) open(nodeId)
    },
    onDoubleClick: (e: ReactMouseEvent) => {
      e.stopPropagation()
      open(nodeId)
    },
  })

  /* ---------- render ---------- */

  return (
    <>
      <WarpFilter />
      <div
        ref={rootRef}
        className={`mac ${active ? 'is-active' : ''}`}
        style={{ width: SCREEN_PX.width, height: SCREEN_PX.height }}
        onClickCapture={(e) => {
          // while not zoomed in, any click just powers the computer on
          if (!active) {
            e.stopPropagation()
            e.preventDefault()
            return onActivate()
          }
          redispatch(e, 'click')
        }}
        onDoubleClickCapture={(e) => (active ? redispatch(e, 'dblclick') : e.stopPropagation())}
        onPointerDownCapture={onPointerDownCapture}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={() => {
          if (!booted) return skipBoot() // a click skips the boot animation
          setSelected(null)
        }}
        onPointerEnter={() => onHoverChange?.(true)}
        onPointerLeave={() => {
          onHoverChange?.(false)
          hoverRef.current?.classList.remove('is-hover')
          hoverRef.current = null
        }}
      >
        <div
          className={`raster phase-${phase}`}
          onAnimationEnd={(e) => {
            if (phase === 'shutdown' && e.animationName === 'crt-off') powerOff()
          }}
          style={{ left: WARP.source.x, top: WARP.source.y, width: R.width, height: R.height }}
        >
          {phase === 'happy' && (
            <div className="boot-happy">
              <HappyComputer scale={3} />
            </div>
          )}

          {phase === 'welcome' && (
            <div className="boot-welcome">
              <div className="welcome">
                <MenuGlyph />
                <div className="welcome-text">{c.ui.welcome}</div>
                <div className="progress" role="progressbar" aria-label={c.ui.startingUp}>
                  <span />
                </div>
              </div>
            </div>
          )}

          {(booted || phase === 'shutdown') && (
            <>
              <div className="menubar">
                <span className="menu-glyph">
                  <MenuGlyph />
                </span>
                <span className="menu-name">{c.person.name}</span>
                <MenuLang />
                <Clock />
              </div>


              {wins.map((w) => {
                const node = FS[w.id]
                return (
                  <Window
                    key={w.id}
                    win={w}
                    node={node}
                    active={w.id === topId}
                    onClose={w.id === FINDER ? undefined : () => close(w.id)}
                    closeLabel={c.ui.close(node.name)}
                  >
                    {node.kind === 'folder' ? (
                      <div className="grid">
                        {node.children.map((cid) => (
                          <IconItem
                            key={cid}
                            icon={FS[cid].icon}
                            label={FS[cid].name}
                            {...iconProps(`${w.id}/${cid}`, cid)}
                          />
                        ))}
                      </div>
                    ) : (
                      node.body()
                    )}
                  </Window>
                )
              })}
            </>
          )}
        </div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */

const LOCALE = { en: 'en-GB', ru: 'ru-RU', kk: 'kk-KZ' } as const

/** Language choice in the menu bar (in the 3D view the language is changed inside the computer). */
function MenuLang() {
  const c = useContent()
  const lang = useLang()
  return (
    <span className="menu-lang" role="group" aria-label={c.ui.language}>
      {LANGS.map((l) => (
        <button
          key={l.id}
          type="button"
          lang={l.id}
          aria-pressed={l.id === lang}
          aria-label={l.name}
          onClick={(e) => {
            e.stopPropagation()
            setLang(l.id)
          }}
        >
          {l.label}
        </button>
      ))}
    </span>
  )
}

function Clock() {
  const lang = useLang()
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(t)
  }, [])
  return <span className="menu-clock">{now.toLocaleTimeString(LOCALE[lang], { hour: '2-digit', minute: '2-digit' })}</span>
}

type IconProps = {
  icon: IconKind
  label: string
  selected: boolean
  onClick: (e: ReactMouseEvent) => void
  onDoubleClick: (e: ReactMouseEvent) => void
}

function IconItem({ icon, label, selected, ...handlers }: IconProps) {
  return (
    <button className={`icon ${selected ? 'is-selected' : ''}`} {...handlers}>
      <Icon kind={icon} />
      <span className="icon-label">{label}</span>
    </button>
  )
}

type WindowProps = {
  win: Win
  node: FsNode
  active: boolean
  /** Omitted for windows that can't be closed (the Finder). */
  onClose?: () => void
  closeLabel: string
  children: ReactNode
}

function Window({ win, node, active, onClose, closeLabel, children }: WindowProps) {
  return (
    <section
      data-win={win.id}
      className={`win ${active ? 'is-active' : ''} win-${node.kind}`}
      style={{ left: win.x, top: win.y, width: win.w, height: win.h, zIndex: win.z }}
      aria-label={node.name}
      onClick={(e) => e.stopPropagation()}
    >
      <header className="win-title" data-drag>
        {active && onClose && (
          <button
            className="win-box win-close"
            aria-label={closeLabel}
            onClick={(e) => {
              e.stopPropagation()
              onClose()
            }}
          />
        )}
        <span className="win-name">{node.name}</span>
        {active && <span className="win-box win-zoom" aria-hidden />}
      </header>
      {node.kind === 'folder' && (
        <div className="win-info">
          {node.info.map((t, i) => (
            <span key={i}>{t}</span>
          ))}
        </div>
      )}
      <div className="win-body">{children}</div>
    </section>
  )
}
