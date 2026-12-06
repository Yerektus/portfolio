import { LANGS, setLang, useContent, useLang } from './i18n'

export function LangSwitch({ className = '' }: { className?: string }) {
  const c = useContent()
  const lang = useLang()
  return (
    <div className={`lang-switch ${className}`} role="group" aria-label={c.ui.language}>
      {LANGS.map((l) => (
        <button
          key={l.id}
          lang={l.id}
          aria-pressed={l.id === lang}
          aria-label={l.name}
          title={l.name}
          onClick={() => setLang(l.id)}
        >
          {l.label}
        </button>
      ))}
    </div>
  )
}
