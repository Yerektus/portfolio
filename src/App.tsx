import { Suspense, lazy, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { sound } from './audio/sound'
import { useContent, useLang } from './i18n'
import { LangSwitch } from './LangSwitch'
import { TextSite } from './text/TextSite'

// The 3D scene (three.js + models) is only downloaded for the 3D version.
const Stage3D = lazy(() => import('./Stage3D'))

type View = '3d' | 'text'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'))
  } catch {
    return false
  }
}

/** ?view= in the URL wins; otherwise phones and browsers without WebGL get the text version. */
function initialView(): View {
  const v = new URLSearchParams(window.location.search).get('view')
  if (v === '3d' || v === 'text') return v
  return window.innerWidth < 768 || !hasWebGL() ? 'text' : '3d'
}

export default function App() {
  const c = useContent()
  const lang = useLang()
  const [view, setViewState] = useState<View>(initialView)

  const setView = useCallback((v: View) => {
    setViewState(v)
    const url = new URL(window.location.href)
    url.searchParams.set('view', v)
    window.history.replaceState(null, '', url)
  }, [])

  // page language, title and description follow the selected language
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = c.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', c.meta.description)
  }, [lang, c])

  return view === 'text' ? (
    <TextSite onShow3D={() => setView('3d')} />
  ) : (
    <Experience3D onShowText={() => setView('text')} />
  )
}

/* ------------------------------------------------------------------ */
/* 3D version                                                          */
/* ------------------------------------------------------------------ */

function Experience3D({ onShowText }: { onShowText: () => void }) {
  const c = useContent()
  const [focused, setFocused] = useState(false)
  const focus = useCallback(() => setFocused(true), [])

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
      <Suspense fallback={<div className="loader" role="status">{c.ui.loading}…</div>}>
        <Stage3D focused={focused} onFocus={focus} onMiss={() => setFocused(false)} />
      </Suspense>

      <div className={`overlay ${focused ? 'is-focused' : ''}`}>
        <h1 className="sr-only">{c.meta.title}</h1>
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
      aria-label={muted ? c.ui.soundOff : c.ui.soundOn}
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
