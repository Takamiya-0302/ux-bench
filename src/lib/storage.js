import { useEffect, useState } from 'react'

// localStorage が使えない環境でも壊れないようにする
export function useStoredState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      return raw ? JSON.parse(raw) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* 保存できなくても動作は続ける */
    }
  }, [key, value])
  return [value, setValue]
}
