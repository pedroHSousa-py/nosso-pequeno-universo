import { useCallback, useEffect, useState } from 'react'

const PREFIX = 'nosso-universo:'

/** Estado salvo no navegador (localStorage). Cada aparelho/navegador guarda o seu. */
export function useLocalStorage(key, initialValue) {
  const fullKey = PREFIX + key
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(fullKey)
      return raw !== null ? JSON.parse(raw) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(fullKey, JSON.stringify(value))
    } catch {
      /* modo privado ou armazenamento cheio: segue sem salvar */
    }
  }, [fullKey, value])

  const remove = useCallback(() => {
    try { window.localStorage.removeItem(fullKey) } catch { /* ignore */ }
    setValue(initialValue)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullKey])

  return [value, setValue, remove]
}
