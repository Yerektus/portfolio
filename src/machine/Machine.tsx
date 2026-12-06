// "Human / Machine" switch at the bottom of the screen, and the Machine view:
// the whole portfolio as plain Markdown in the current language.
import { useEffect, useMemo, useState } from 'react'
import { useContent } from '../i18n'
import { LangSwitch } from '../LangSwitch'
import { toMarkdown } from './markdown'
import './machine.css'

export type Audience = 'human' | 'machine'

export function AudienceSwitch({ value, onChange }: { value: Audience; onChange: (a: Audience) => void }) {
  const c = useContent()
  const a = c.ui.audience
  return (
    <fieldset className="audience">
      <legend className="sr-only">{a.label}</legend>
      {(['human', 'machine'] as const).map((id) => (
        <label key={id}>
          <input type="radio" name="audience" value={id} checked={value === id} onChange={() => onChange(id)} />
          <span>{a[id]}</span>
        </label>
      ))}
    </fieldset>
  )
}

export function MachineView() {
  const c = useContent()
  const md = useMemo(() => toMarkdown(c), [c])
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 1500)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(md)
      setCopied(true)
    } catch {
      /* clipboard not available (http, old browser): the text can still be selected */
    }
  }

  return (
    <div className="machine">
      <div className="machine-bar">
        <button type="button" className="machine-copy" onClick={copy} aria-live="polite">
          {copied ? c.ui.audience.copied : c.ui.audience.copy}
        </button>
        <LangSwitch className="machine-lang" />
      </div>
      <main>
        <h1 className="sr-only">{c.meta.title}</h1>
        <pre className="machine-md">{md}</pre>
      </main>
    </div>
  )
}
