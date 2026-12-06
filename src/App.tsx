import { Component, Suspense, lazy, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { sound } from './audio/sound'
import { useContent, useLang } from './i18n'
import { LangSwitch } from './LangSwitch'
import { TextSite } from './text/TextSite'
import { AudienceSwitch, MachineView, type Audience } from './machine/Machine'

// The 3D scene (three.js + models) is only downloaded for the 3D version.
const Stage3D = lazy(() => import('./Stage3D'))

type View = '3d' | 'text'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext() // free the probe context
    return !!gl
  } catch {
    return false
  }
}

/** Phones and tablets by device, not by window width (landscape phones are > 768 px wide). */
function isHandheld() {
  const touchOnly = window.matchMedia('(pointer: coarse) and (hover: none)').matches
  return touchOnly || Math.min(window.screen.width, window.screen.height) < 768
}

/** ?view= in the URL wins; otherwise phones, small windows and browsers without WebGL get the text version. */
function initialView(): View {
  const v = new URLSearchParams(window.location.search).get('view')
  if (v === '3d' || v === 'text') return v
  return isHandheld() || window.innerWidth < 768 || !hasWebGL() ? 'text' : '3d'
}

/** If anything in the 3D chunk fails (chunk 404, WebGL error, model error), fall back to the text version. */
class FallbackToText extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.error('3D view failed, showing the text version instead:', error)
    this.props.onError()
  }
  render() {
    return this.state.failed ? null : this.props.children
  }
}

export default function App() {
  const c = useContent()
  const lang = useLang()
  const [view, setViewState] = useState<View>(initialView)
  const [audience, setAudienceState] = useState<Audience>(() =>
    new URLSearchParams(window.location.search).get('mode') === 'machine' ? 'machine' : 'human',
  )

  const setAudience = useCallback((a: Audience) => {
    setAudienceState(a)
    const url = new URL(window.location.href)
    if (a === 'machine') url.searchParams.set('mode', 'machine')
    else url.searchParams.delete('mode')
    window.history.replaceState(null, '', url)
    window.scrollTo(0, 0)
  }, [])

  const setView = useCallback((v: View) => {
    setViewState(v)
    const url = new URL(window.location.href)
    url.searchParams.set('view', v)
    window.history.replaceState(null, '', url)
  }, [])

  // global styles differ per view (the 3D view locks page scrolling)
  useEffect(() => {
    document.documentElement.dataset.view = audience === 'machine' ? 'machine' : view
  }, [view, audience])

  // page language, title and description follow the selected language
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = c.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', c.meta.description)
  }, [lang, c])

  return (
    <>
      {audience === 'machine' ? (
        <MachineView />
      ) : view === 'text' ? (
        <TextSite onShow3D={() => setView('3d')} />
      ) : (
        <Experience3D onShowText={() => setView('text')} />
      )}
      <AudienceSwitch value={audience} onChange={setAudience} />
    </>
  )
}

/* ------------------------------------------------------------------ */
/* 3D version                                                          */
/* ------------------------------------------------------------------ */

function Experience3D({ onShowText }: { onShowText: () => void }) {
  const c = useContent()
  const [focused, setFocused] = useState(false)
  const focus = useCallback(() => setFocused(true), [])
  const openerRef = useRef<HTMLButtonElement>(null)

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
    if (!focused && wasFocused.current) {
      sound.play('crtOff', { volume: 0.7, channel: 'crt' })
      // keyboard users get their focus back where they started
      if (document.activeElement === document.body || !document.activeElement) openerRef.current?.focus()
    }
    wasFocused.current = focused
  }, [focused])

  return (
    <>
      <FallbackToText onError={onShowText}>
        <Suspense fallback={<div className="loader">{c.ui.loading}…</div>}>
          <Stage3D focused={focused} onFocus={focus} onMiss={() => setFocused(false)} onFail={onShowText} />
        </Suspense>
      </FallbackToText>

      <div className={`overlay ${focused ? 'is-focused' : ''}`}>
        <h1 className="sr-only">{c.meta.title}</h1>
        {!focused && (
          // keyboard access to the 3D computer; visible only when focused (like a skip link)
          <button ref={openerRef} className="open-computer" onClick={focus}>
            {c.ui.openComputer}
          </button>
        )}
        <div className="top-controls">
          <LangSwitch />
          <button className="pill" onClick={onShowText}>
            {c.ui.textVersion}
          </button>
          <SoundToggle />
        </div>
        {focused && (
          <button className="back" onClick={() => setFocused(false)} aria-label={`${c.ui.back} (Esc)`} title={`${c.ui.back} (Esc)`}>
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
            <span className="back-label">{c.ui.back}</span>
          </button>
        )}
      </div>
    </>
  )
}

function SoundToggle() {
  const c = useContent()
  const muted = useSyncExternalStore(
    (cb) => sound.subscribe(cb),
    () => sound.muted,
  )
  return (
    <button
      className="sound-toggle"
      onClick={() => sound.setMuted(!muted)}
      aria-label={c.ui.sound}
      aria-pressed={!muted}
      title={muted ? c.ui.soundOff : c.ui.soundOn}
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
