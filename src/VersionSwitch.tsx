// Small switch at the bottom of the screen: Human = text version,
// Machine = the 3D computer.
import { useContent } from './i18n'

type View = '3d' | 'text'

export function VersionSwitch({ value, onChange }: { value: View; onChange: (v: View) => void }) {
  const c = useContent()
  const s = c.ui.versionSwitch
  const options = [
    { view: 'text', label: s.human, title: c.ui.textVersion },
    { view: '3d', label: s.machine, title: c.ui.view3d },
  ] as const
  return (
    <fieldset className="version-switch">
      <legend className="sr-only">{s.label}</legend>
      {options.map((o) => (
        <label key={o.view} title={o.title}>
          <input type="radio" name="version" checked={value === o.view} onChange={() => onChange(o.view)} />
          <span>{o.label}</span>
          <span className="sr-only"> ({o.title})</span>
        </label>
      ))}
    </fieldset>
  )
}
