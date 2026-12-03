import { useCallback, useEffect, useState } from 'react'
import { apiGet, isDatabaseMissing, isNotBuilt } from './client'

export type ApiState<T> =
  | { status: 'loading' }
  | { status: 'ok'; data: T }
  | { status: 'nodb' }
  | { status: 'notbuilt' }
  | { status: 'error' }

const LOADING = { status: 'loading' } as const

/**
 * Loads one API resource and exposes retry. Aborts on unmount or path change.
 * Each result is stored with the request it answers, so a new path or a retry reads as loading
 * without setting state inside the effect.
 */
export function useApi<T>(path: string): [ApiState<T>, () => void] {
  const [attempt, setAttempt] = useState(0)
  const key = `${path}#${attempt}`
  const [result, setResult] = useState<{ key: string; state: ApiState<T> } | null>(null)
  useEffect(() => {
    const ac = new AbortController()
    apiGet<T>(path, ac.signal)
      .then((data) => setResult({ key, state: { status: 'ok', data } }))
      .catch((e: unknown) => {
        if (e instanceof DOMException && e.name === 'AbortError') return
        setResult({ key, state: { status: isDatabaseMissing(e) ? 'nodb' : isNotBuilt(e) ? 'notbuilt' : 'error' } })
      })
    return () => ac.abort()
  }, [path, key])
  const retry = useCallback(() => setAttempt((n) => n + 1), [])
  return [result?.key === key ? result.state : LOADING, retry]
}
