import { useEffect, useState } from 'react'

/** Like useState, but the value is remembered between visits. */
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved !== null ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // Storage can be full or blocked (e.g. private mode). The app still works.
    }
  }, [key, value])

  return [value, setValue]
}
