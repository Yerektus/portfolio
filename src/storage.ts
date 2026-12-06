// localStorage can throw (blocked site data, some webviews, private modes).
// These helpers never throw; the site just won't remember the setting.
export function safeGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

export function safeSet(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value)
  } catch {
    /* storage unavailable: keep the value in memory only */
  }
}
