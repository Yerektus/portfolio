// Loading screen of the 3D view, in the text version's style: black,
// serif name, thin progress line, green glow at the bottom.
import { useContent } from './i18n'

export function LoadingScreen({ progress, done = false }: { progress?: number; done?: boolean }) {
  const c = useContent()
  const pct = progress === undefined ? undefined : Math.round(progress)
  return (
    <div className={`loader ${done ? 'is-done' : ''}`}>
      <div className="loader-glow" aria-hidden />
      <p className="loader-name" aria-hidden>
        {c.person.name}
      </p>
      <span
        className="loader-bar"
        role="progressbar"
        aria-label={c.ui.loading}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pct}
      >
        <span style={{ width: `${pct ?? 0}%` }} />
      </span>
      <span className="loader-text" aria-hidden>
        {c.ui.loading}
        {pct === undefined ? '…' : ` ${pct}%`}
      </span>
    </div>
  )
}
