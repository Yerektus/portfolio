// Language state shared by every React root (the page and the in-screen UI).
// Order of preference: ?lang= in the URL, the visitor's last choice, the
// browser language, English.
import { useSyncExternalStore } from 'react'
import type { Content } from './content/types'
import { en } from './content/en'
import { ru } from './content/ru'
import { kk } from './content/kk'
import { safeGet, safeSet } from './storage'

export type Lang = 'kk' | 'ru' | 'en'

export const LANGS: { id: Lang; label: string; name: string }[] = [
  { id: 'kk', label: 'ҚАЗ', name: 'Қазақша' },
  { id: 'ru', label: 'РУС', name: 'Русский' },
  { id: 'en', label: 'ENG', name: 'English' },
]

const CONTENT: Record<Lang, Content> = { en, ru, kk }
const STORAGE_KEY = 'portfolio:lang'

const isLang = (v: unknown): v is Lang => v === 'kk' || v === 'ru' || v === 'en'

function detect(): Lang {
  if (typeof window === 'undefined') return 'en'
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLang(fromUrl)) return fromUrl
  const saved = safeGet(STORAGE_KEY)
  if (isLang(saved)) return saved
  const nav = navigator.language.toLowerCase()
  if (nav.startsWith('kk')) return 'kk'
  if (nav.startsWith('ru')) return 'ru'
  return 'en'
}

let current: Lang = detect()
const listeners = new Set<() => void>()

export function setLang(lang: Lang) {
  if (lang === current) return
  current = lang
  safeSet(STORAGE_KEY, lang)
  // keep the URL shareable without adding history entries
  const url = new URL(window.location.href)
  url.searchParams.set('lang', lang)
  window.history.replaceState(null, '', url)
  listeners.forEach((l) => l())
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export const useLang = () => useSyncExternalStore(subscribe, () => current)
export const useContent = () => CONTENT[useLang()]
export const getContent = () => CONTENT[current]
