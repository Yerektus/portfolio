// Small switch at the bottom of the screen: 3D computer (first, the main
// experience on desktop) or the 2D text version.
import { useContent } from './i18n'

type View = '3d' | 'text'

export function VersionSwitch({ value, onChange }: { value: View; onChange: (v: View) => void }) {
  const c = useContent()
  const s = c.ui.versionSwitch
  const options = [
    { view: '3d', label: s.view3d, title: c.ui.view3d },
    { view: 'text', label: s.view2d, title: c.ui.textVersion },
  ] as const
  return (
    <fieldset className="version-switch">
      <legend className="sr-only">{s.label}</legend>
      {options.map((o) => (
        <label key={o.view} title={o.title}>
          <input
            type="radio"
            name="version"
            value={o.view}
            aria-label={o.title}
            checked={value === o.view}
            onChange={() => onChange(o.view)}
          />
          <span aria-hidden>{o.label}</span>
        </label>
      ))}
    </fieldset>
  )
}
